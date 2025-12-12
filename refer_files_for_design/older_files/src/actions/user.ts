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
                userId,
                status: 'CONFIRMED' // Or whatever successful status implies
            }
        })

        return {
            success: true,
            completedBookings: count
        }
    } catch (error) {
        console.error('Error checking user bookings:', error)
        return { success: false, completedBookings: 0 }
    }
}
