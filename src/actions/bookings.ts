'use server'

import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"

type BookingItem = {
    id: string
    price: number
    variantId?: string
}

type CreateBookingParams = {
    items: BookingItem[]
    totalAmount: number
    discount: number
    finalAmount: number
    paymentOption: 'FULL' | 'HALF' | 'ONSITE'
    paidAmount: number
    userId: string
    date: string
    time: string
    phone: string
    name: string
    email: string
}

export async function createBooking(data: CreateBookingParams) {
    try {
        // Combine date and time
        const appointmentDate = new Date(`${data.date}T${data.time}:00`)

        // Use a transaction to ensure all records are created or none
        await db.$transaction(async (tx) => {
            // 0. Ensure User exists (Upsert)
            // This handles cases where Clerk user exists but DB user doesn't
            await tx.user.upsert({
                where: { id: data.userId },
                update: {
                    phone: data.phone,
                    // We can also update name/email if we want to keep them in sync
                    name: data.name,
                    // Don't update email usually as it's a unique key, but here we can trust Clerk's email
                },
                create: {
                    id: data.userId,
                    email: data.email,
                    name: data.name,
                    phone: data.phone,
                }
            })

            // 1. Create the Booking
            const booking = await tx.booking.create({
                data: {
                    userId: data.userId,
                    totalAmount: data.totalAmount,
                    discount: data.discount,
                    finalAmount: data.finalAmount,
                    paymentOption: data.paymentOption,
                    status: 'CONFIRMED', // Auto-confirm for demo
                }
            })

            // 2. Create Appointments for each item
            for (const item of data.items) {
                await tx.appointment.create({
                    data: {
                        date: appointmentDate,
                        status: 'CONFIRMED', // Auto-confirm for demo
                        userId: data.userId,
                        serviceId: item.id,
                        variantId: item.variantId, // Added variant support
                        bookingId: booking.id
                    }
                })
            }

            // 3. Create Payment Record (if not onsite, or even for onsite to track pending)
            await tx.payment.create({
                data: {
                    amount: data.paidAmount,
                    status: data.paymentOption === 'ONSITE' ? 'PENDING' : 'PAID', // Assume instant success for demo
                    bookingId: booking.id,
                    transactionId: `DEMO-${Date.now()}`
                }
            })
        })

        revalidatePath('/admin/appointments')
        revalidatePath('/admin/payments')
        revalidatePath('/dashboard')

        return { success: true }
    } catch (error) {
        console.error('Booking creation failed:', error)
        return { success: false, error: `Failed to create booking: ${error instanceof Error ? error.message : String(error)}` }
    }
}


import { auth } from "@clerk/nextjs/server"

export async function getAllBookings() {
    try {
        const bookings = await db.booking.findMany({
            include: {
                user: true,
                appointments: {
                    include: {
                        service: true
                    }
                },
                payment: true
            },
            orderBy: { createdAt: 'desc' }
        })
        return { success: true, data: bookings }
    } catch (error) {
        return { success: false, error: "Failed to fetch bookings" }
    }
}

export async function getMyBookings() {
    const { userId } = await auth()
    if (!userId) return { success: false, error: "Unauthorized" }

    try {
        const bookings = await db.booking.findMany({
            where: { userId },
            include: {
                appointments: {
                    include: {
                        service: true
                    }
                },
                payment: true
            },
            orderBy: { createdAt: 'desc' }
        })
        return { success: true, data: bookings }
    } catch (error) {
        return { success: false, error: "Failed to fetch bookings" }
    }
}

export async function deleteBooking(id: string) {
    try {
        await db.booking.delete({
            where: { id }
        })

        revalidatePath('/admin/appointments')
        revalidatePath('/dashboard')
        return { success: true }
    } catch (error) {
        console.error("Delete failed:", error)
        return { success: false, error: "Failed to delete booking" }
    }
}


import { PaymentStatus } from "@prisma/client"

export async function updateBookingStatus(id: string, status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED') {
    try {
        // Update booking status
        const booking = await db.booking.update({
            where: { id },
            data: { status }
        })

        // Also update related appointments to match
        await db.appointment.updateMany({
            where: { bookingId: id },
            data: { status }
        })

        // If completed, ensure payment is marked as PAID
        if (status === 'COMPLETED') {
            await db.payment.updateMany({
                where: { bookingId: id },
                data: { status: 'PAID' }
            })
        }

        revalidatePath('/admin/appointments')
        revalidatePath('/dashboard')
        revalidatePath('/admin/payments')
        return { success: true }
    } catch (error) {
        console.error("Update status failed:", error)
        return { success: false, error: "Failed to update booking status" }
    }
}
