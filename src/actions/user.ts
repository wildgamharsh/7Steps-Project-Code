'use server'

import { db } from "@/lib/db"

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
