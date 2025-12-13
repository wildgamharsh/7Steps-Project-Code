'use server'

import { db } from '@/lib/db'
import { ServiceCategory } from '@prisma/client'

export async function getServicesByCategory(category: ServiceCategory) {
    try {
        const subcategories = await db.serviceSubcategory.findMany({
            where: { category, active: true },
            include: {
                services: {
                    where: { active: true },
                    orderBy: { displayOrder: 'asc' },
                    include: { variants: true }
                }
            },
            orderBy: { displayOrder: 'asc' }
        })

        return { success: true, data: subcategories }
    } catch (error) {
        return { success: false, error: 'Failed to fetch services' }
    }
}

export async function getAllServices() {
    try {
        const subcategories = await db.serviceSubcategory.findMany({
            where: { active: true },
            include: {
                services: {
                    where: { active: true },
                    orderBy: { displayOrder: 'asc' },
                    include: { variants: true }
                }
            },
            orderBy: { displayOrder: 'asc' }
        })

        return { success: true, data: subcategories }
    } catch (error) {
        return { success: false, error: 'Failed to fetch services' }
    }
}

export async function getCourses() {
    try {
        const courses = await db.course.findMany({
            where: { active: true },
            orderBy: { displayOrder: 'asc' }
        })

        return { success: true, data: courses }
    } catch (error) {
        return { success: false, error: 'Failed to fetch courses' }
    }
}

export async function getBridalPackages() {
    try {
        const packages = await db.bridalPackage.findMany({
            where: { active: true },
            orderBy: { displayOrder: 'asc' }
        })

        return { success: true, data: packages }
    } catch (error) {
        return { success: false, error: 'Failed to fetch bridal packages' }
    }
}
