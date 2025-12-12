'use server'

import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { auth } from "@clerk/nextjs/server"

export async function createBooking(data: any) {
    try {
        const { userId, items, totalAmount, discount, finalAmount, paymentOption, paidAmount, date, time, phone, name, email } = data

        if (!userId || !items || items.length === 0) {
            // Simplified validation for now. 
            // If real inventory check existed, we would return invalidIds: string[]
            return { success: false, error: 'Invalid booking data', invalidIds: [] }
        }

        // 1. Update User Profile if phone provided
        if (phone) {
            await db.user.update({
                where: { id: userId },
                data: { phone }
            })
        }

        // 2. Create Booking Transaction
        const booking = await db.booking.create({
            data: {
                userId,
                totalAmount,
                discount,
                finalAmount,
                paidAmount,
                paymentMethod: paymentOption, // Mapping paymentOption to paymentMethod field
                status: paymentOption === 'ONSITE' ? 'PENDING' : 'CONFIRMED', // Simplified status logic
                date: new Date(date),
                time,
                appointments: {
                    create: items.map((item: any) => ({
                        serviceId: item.id,
                        date: new Date(date),
                        time,
                        price: item.price,
                        status: 'SCHEDULED'
                    }))
                }
            }
        })

        revalidatePath('/dashboard')
        revalidatePath('/admin/appointments')

        return { success: true, bookingId: booking.id }
    } catch (error: any) {
        console.error('Error creating booking:', error)
        return { success: false, error: error.message || 'Failed to create booking' }
    }
}

export async function getMyBookings() {
    const { userId } = await auth()

    if (!userId) {
        return { success: false, error: 'Unauthorized' }
    }

    try {
        const bookings = await db.booking.findMany({
            where: {
                userId
            },
            include: {
                appointments: {
                    include: {
                        service: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        })

        return { success: true, data: bookings }
    } catch (error) {
        console.error('Error fetching bookings:', error)
        return { success: false, error: 'Failed to fetch bookings' }
    }
}

export async function deleteBooking(bookingId: string) {
    const { userId } = await auth()

    if (!userId) {
        return { success: false, error: 'Unauthorized' }
    }

    try {
        // Verify ownership
        const booking = await db.booking.findUnique({
            where: { id: bookingId }
        })

        if (!booking || booking.userId !== userId) {
            return { success: false, error: 'Booking not found or unauthorized' }
        }

        // Delete appointments first (cascade should handle this usually, but safe to be explicit if not configured)
        // Assuming cascade delete is configured in schema for appointments
        await db.booking.delete({
            where: { id: bookingId }
        })

        revalidatePath('/dashboard')
        return { success: true }
    } catch (error) {
        console.error('Error deleting booking:', error)
        return { success: false, error: 'Failed to delete booking' }
    }
}

export async function getAllBookings() {
    // Admin function
    try {
        const bookings = await db.booking.findMany({
            include: {
                user: true,
                appointments: {
                    include: {
                        service: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        })
        return { success: true, data: bookings }
    } catch (error) {
        console.error('Error fetching all bookings:', error)
        return { success: false, error: 'Failed to fetch bookings' }
    }
}

export async function updateBookingStatus(bookingId: string, status: string) {
    try {
        await db.booking.update({
            where: { id: bookingId },
            data: { status }
        })
        revalidatePath('/admin/appointments')
        return { success: true }
    } catch (error) {
        console.error('Error updating booking status:', error)
        return { success: false, error: 'Failed to update status' }
    }
}
