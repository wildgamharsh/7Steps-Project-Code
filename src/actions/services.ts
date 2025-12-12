'use server'

import { db } from "@/lib/db"
import { Service } from "@prisma/client"
import { revalidatePath } from "next/cache"

export async function getServices() {
    try {
        const services = await db.service.findMany({
            where: { active: true },
            orderBy: { name: 'asc' }
        })
        return { success: true, data: services }
    } catch (error) {
        return { success: false, error: "Failed to fetch services" }
    }
}

export async function createService(data: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
        const service = await db.service.create({
            data: {
                ...data,
                price: data.price, // Ensure decimal handling if needed
            }
        })
        revalidatePath('/services')
        return { success: true, data: service }
    } catch (error) {
        return { success: false, error: "Failed to create service" }
    }
}

export async function updateService(id: string, data: Partial<Service>) {
    try {
        const service = await db.service.update({
            where: { id },
            data
        })
        revalidatePath('/services')
        return { success: true, data: service }
    } catch (error) {
        return { success: false, error: "Failed to update service" }
    }
}

export async function deleteService(id: string) {
    try {
        // Soft delete: Just mark as inactive so history is preserved
        await db.service.update({
            where: { id },
            data: { active: false }
        })

        revalidatePath('/services')
        revalidatePath('/admin/services')
        return { success: true }
    } catch (error) {
        return { success: false, error: "Failed to delete service" }
    }
}
