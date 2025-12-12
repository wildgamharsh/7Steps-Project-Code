'use server'

import { db } from "@/lib/db"

export async function getAdminStats() {
    try {
        const totalBookings = await db.booking.count()

        const totalServices = await db.service.count({
            where: { active: true }
        })

        const totalUsers = await db.user.count()

        // Calculate revenue
        const revenueResult = await db.booking.aggregate({
            _sum: {
                finalAmount: true
            },
            where: {
                status: 'CONFIRMED' // Only count confirmed revenue
            }
        })
        const totalRevenue = revenueResult._sum.finalAmount || 0

        const recentBookings = await db.booking.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                user: true
            }
        })

        const pendingAppointments = await db.booking.count({
            where: { status: 'PENDING' }
        })

        return {
            success: true,
            data: {
                totalAppointments: totalBookings, // Alias for page compatibility
                totalServices,
                totalCustomers: totalUsers, // Alias
                totalRevenue,
                recentBookings,
                pendingAppointments
            }
        }
    } catch (error) {
        console.error('Error fetching admin stats:', error)
        return { success: false, error: 'Failed to fetch stats' }
    }
}
