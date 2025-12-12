'use server'

import { db } from "@/lib/db"
import { Appointment, AppointmentStatus } from "@prisma/client"
import { revalidatePath } from "next/cache"
import { auth } from "@clerk/nextjs/server"

export async function getMyAppointments() {
    const { userId } = await auth()
    if (!userId) return { success: false, error: "Unauthorized" }

    try {
        const appointments = await db.appointment.findMany({
            where: { userId },
            include: { service: true },
            orderBy: { date: 'desc' }
        })
        return { success: true, data: appointments }
    } catch (error) {
        return { success: false, error: "Failed to fetch appointments" }
    }
}

import { getOrCreateUser } from "@/lib/auth"

export async function createAppointment(data: { serviceId: string, date: Date, notes?: string }) {
    const user = await getOrCreateUser()
    if (!user) return { success: false, error: "Unauthorized" }

    try {
        // Basic validation: Check if service exists
        const service = await db.service.findUnique({ where: { id: data.serviceId } })
        if (!service) return { success: false, error: "Service not found" }

        // TODO: Add availability check here

        const appointment = await db.appointment.create({
            data: {
                userId: user.id,
                serviceId: data.serviceId,
                date: data.date,
                notes: data.notes,
                status: 'PENDING'
            }
        })

        revalidatePath('/appointments')
        return { success: true, data: appointment }
    } catch (error) {
        console.error(error)
        return { success: false, error: "Failed to book appointment" }
    }
}

export async function updateAppointmentStatus(id: string, status: AppointmentStatus) {
    // TODO: Add Admin check
    try {
        const appointment = await db.appointment.update({
            where: { id },
            data: { status }
        })
        revalidatePath('/admin/appointments')
        return { success: true, data: appointment }
    } catch (error) {
        return { success: false, error: "Failed to update appointment" }
    }
}
export async function getAllAppointments() {
    // TODO: Add Admin check
    try {
        const appointments = await db.appointment.findMany({
            include: {
                service: true,
                user: true
            },
            orderBy: { date: 'desc' }
        })
        return { success: true, data: appointments }
    } catch (error) {
        return { success: false, error: "Failed to fetch all appointments" }
    }
}
