'use server'

import { db } from "@/lib/db"

export async function getAdminStats() {
    try {
        const [
            totalAppointments,
            pendingAppointments,
            totalServices,
            totalCustomers
        ] = await Promise.all([
            db.appointment.count(),
            db.appointment.count({ where: { status: 'PENDING' } }),
            db.service.count({ where: { active: true } }),
            db.user.count({ where: { role: 'CUSTOMER' } })
        ])

        // Calculate actual revenue from Payments table
        const paidPayments = await db.payment.findMany({
            where: { status: 'PAID' }
        })

        const totalRevenue = paidPayments.reduce((acc: number, curr: any) => {
            return acc + Number(curr.amount)
        }, 0)

        return {
            success: true,
            data: {
                totalAppointments,
                pendingAppointments,
                totalServices,
                totalCustomers,
                totalRevenue
            }
        }
    } catch (error) {
        return { success: false, error: "Failed to fetch admin stats" }
    }
}
