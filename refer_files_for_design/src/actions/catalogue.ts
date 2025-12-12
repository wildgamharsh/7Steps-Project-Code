'use server'

import { db } from "@/lib/db"

export async function getAllServices() {
    try {
        const categories = await db.serviceSubcategory.findMany({
            where: {
                active: true
            },
            include: {
                services: {
                    where: {
                        active: true
                    },
                    orderBy: {
                        displayOrder: 'asc'
                    }
                }
            },
            orderBy: {
                displayOrder: 'asc'
            }
        })

        return { success: true, data: categories }
    } catch (error) {
        console.error('Error fetching services:', error)
        return { success: false, error: 'Failed to fetch services' }
    }
}

export async function getBridalPackages() {
    try {
        const packages = await db.bridalPackage.findMany({
            where: {
                active: true
            },
            orderBy: {
                displayOrder: 'asc'
            }
        })
        return { success: true, data: packages }
    } catch (error) {
        console.error('Error fetching bridal packages:', error)
        return { success: false, error: 'Failed to fetch bridal packages' }
    }
}

export async function getCourses() {
    try {
        const courses = await db.course.findMany({
            where: {
                active: true
            },
            orderBy: {
                displayOrder: 'asc'
            }
        })
        return { success: true, data: courses }
    } catch (error) {
        console.error('Error fetching courses:', error)
        return { success: false, error: 'Failed to fetch courses' }
    }
}
