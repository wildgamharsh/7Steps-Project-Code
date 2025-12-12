'use server'

import { db } from "@/lib/db"

export async function searchServices(query: string) {
    if (!query || query.length < 2) return { success: true, data: [] }

    try {
        const services = await db.service.findMany({
            where: {
                OR: [
                    { name: { contains: query, mode: 'insensitive' } },
                    { description: { contains: query, mode: 'insensitive' } },
                    {
                        subcategory: {
                            category: {
                                name: { contains: query, mode: 'insensitive' }
                            }
                        }
                    }
                ],
                active: true
            },
            take: 10,
            select: {
                id: true,
                name: true,
                price: true,
                // category is no longer direct, we fetch via subcategory
                // But to keep return shape compatible if possible, or just return what we have
                subcategory: {
                    select: {
                        name: true,
                        category: {
                            select: {
                                name: true
                            }
                        }
                    }
                }
            }
        })

        return { success: true, data: services }
    } catch (error) {
        console.error("Search error:", error)
        return { success: false, error: "Failed to search services" }
    }
}
