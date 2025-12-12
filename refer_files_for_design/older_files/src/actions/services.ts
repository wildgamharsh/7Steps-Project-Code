'use server'

import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { ServiceCategory } from "@prisma/client"

export async function getServices() {
    try {
        const services = await db.service.findMany({
            include: {
                subcategory: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        })
        return { success: true, data: services }
    } catch (error) {
        return { success: false, error: 'Failed to fetch services' }
    }
}

export async function createService(formData: FormData) {
    try {
        const name = formData.get('name') as string
        const price = parseFloat(formData.get('price') as string)
        const duration = parseInt(formData.get('duration') as string)
        const category = formData.get('category') as ServiceCategory
        const subcategoryId = formData.get('subcategoryId') as string
        const description = formData.get('description') as string

        await db.service.create({
            data: {
                name,
                price,
                duration,
                category,
                subcategoryId,
                description,
                active: true,
                displayOrder: 99 // Default
            }
        })

        revalidatePath('/admin/services')
        revalidatePath('/services')
        return { success: true }
    } catch (error) {
        return { success: false, error: 'Failed to create service' }
    }
}

export async function updateService(id: string, formData: FormData) {
    try {
        const name = formData.get('name') as string
        const price = parseFloat(formData.get('price') as string)
        const duration = parseInt(formData.get('duration') as string)
        const category = formData.get('category') as ServiceCategory
        const subcategoryId = formData.get('subcategoryId') as string
        const description = formData.get('description') as string

        await db.service.update({
            where: { id },
            data: {
                name,
                price,
                duration,
                category,
                subcategoryId,
                description
            }
        })

        revalidatePath('/admin/services')
        revalidatePath('/services')
        return { success: true }
    } catch (error) {
        return { success: false, error: 'Failed to update service' }
    }
}

export async function deleteService(id: string) {
    try {
        await db.service.delete({
            where: { id }
        })
        revalidatePath('/admin/services')
        revalidatePath('/services')
        return { success: true }
    } catch (error) {
        return { success: false, error: 'Failed to delete service' }
    }
}
