import { ServiceForm } from "@/components/admin/ServiceForm"
import { db } from "@/lib/db"
import { notFound } from "next/navigation"

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const service = await db.service.findUnique({
        where: { id }
    })

    if (!service) {
        notFound()
    }

    return <ServiceForm service={service} />
}
