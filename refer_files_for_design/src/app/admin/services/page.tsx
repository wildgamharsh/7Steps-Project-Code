import { getServices } from "@/actions/services"
import { Plus } from "lucide-react"
import Link from "next/link"
import { ServicesList } from "@/components/admin/ServicesList"

export default async function AdminServicesPage() {
    const { data: services } = await getServices()

    const serializedServices = services?.map(service => ({
        ...service,
        price: Number(service.price)
    })) || []

    return (
        <div className="p-6 lg:p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#566a7f] mb-1">Services</h1>
                    <p className="text-[#a1acb8]">Manage salon treatments and pricing.</p>
                </div>
                <Link
                    href="/admin/services/new"
                    className="px-4 py-2 bg-[#E83C91] text-white rounded-lg font-medium hover:bg-[#d63384] transition-all shadow-[0_2px_4px_0_rgba(232,60,145,0.4)] hover:translate-y-[-1px] flex items-center gap-2"
                >
                    <Plus size={18} />
                    Add Service
                </Link>
            </div>

            <ServicesList initialServices={serializedServices} />
        </div>
    )
}
