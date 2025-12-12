'use server'

import { db } from "@/lib/db"

export async function getUserProfile(userId: string) {
    try {
        const user = await db.user.findUnique({
            where: { id: userId }
        })

        if (!user) {
            return { success: false, error: 'User not found' }
        }

        return {
            success: true,
            phone: user.phone,
            role: user.role
        }
    } catch (error) {
        console.error('Error fetching user profile:', error)
        return { success: false, error: 'Failed to fetch user profile' }
    }
}

export async function checkUserHasBookings(userId: string) {
    try {
        const count = await db.booking.count({
            where: {
                userId: userId,
                status: {
                    in: ['COMPLETED', 'CONFIRMED', 'PENDING']
                }
            }
        })
        return { completedBookings: count }
    } catch (error) {
        console.error("Failed to check user bookings:", error)
        return { completedBookings: 0 }
    }
}
