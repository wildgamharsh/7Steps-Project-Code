import { getServices, deleteService } from "@/actions/services"
import { Plus, Pencil, Trash2, IndianRupee, Clock } from "lucide-react"
import Link from "next/link"
import { revalidatePath } from "next/cache"

export default async function AdminServicesPage() {
    const { data: services } = await getServices()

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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services?.map((service) => (
                    <div key={service.id} className="bg-white rounded-xl border-none overflow-hidden shadow-[0_2px_6px_0_rgba(67,89,113,0.12)] hover:shadow-lg transition-all duration-300 ease-in-out group will-change-transform transform translate-z-0">
                        <div className="aspect-video relative bg-neutral-100">
                            <img
                                src={service.imageUrl || "https://images.unsplash.com/photo-1560066984-12186d30b71d?auto=format&fit=crop&q=80"}
                                alt={service.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Link
                                    href={`/admin/services/${service.id}`}
                                    className="p-2 bg-white/90 backdrop-blur rounded-lg text-[#E83C91] hover:bg-[#E83C91] hover:text-white transition-colors shadow-sm"
                                >
                                    <Pencil size={16} />
                                </Link>
                                <form action={async () => {
                                    'use server'
                                    await deleteService(service.id)
                                }}>
                                    <button
                                        className="p-2 bg-white/90 backdrop-blur rounded-lg text-[#ff3e1d] hover:bg-[#ff3e1d] hover:text-white transition-colors shadow-sm"
                                        type="submit"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="p-5">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-lg text-[#566a7f]">{service.name}</h3>
                                <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase ${service.active ? 'bg-[#e8fadf] text-[#71dd37]' : 'bg-[#f2f2f3] text-[#8592a3]'}`}>
                                    {service.active ? 'Active' : 'Draft'}
                                </span>
                            </div>

                            <p className="text-[#a1acb8] text-sm mb-4 line-clamp-2">{service.description}</p>

                            <div className="flex items-center justify-between text-sm text-[#566a7f] pt-4 border-t border-[#d9dee3]/50">
                                <div className="flex items-center gap-1 font-semibold">
                                    <IndianRupee size={14} className="text-[#E83C91]" />
                                    <span>{Number(service.price)}</span>
                                </div>
                                <div className="flex items-center gap-1 font-semibold">
                                    <Clock size={14} className="text-[#E83C91]" />
                                    <span>{service.duration} mins</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
