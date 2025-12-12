'use client'

import { useState } from "react"
import { Service } from "@prisma/client"
import Link from "next/link"
import { Pencil, Trash2, IndianRupee, Clock, Search } from "lucide-react"
import { deleteService } from "@/actions/services"

// Create a type that extends Service but overrides 'price' to be number
type SerializedService = Omit<Service, 'price'> & { price: number; subcategory?: { name: string } | null }

interface ServicesListProps {
    initialServices: SerializedService[]
}

export function ServicesList({ initialServices }: ServicesListProps) {
    const [searchTerm, setSearchTerm] = useState("")

    const filteredServices = initialServices.filter(service =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.subcategory?.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-6">
            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                <input
                    type="text"
                    placeholder="Search services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 focus:ring-2 focus:ring-[#E83C91] focus:border-transparent outline-none transition-all"
                />
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((service) => (
                    <div key={service.id} className="bg-white rounded-xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className="font-bold text-lg text-[#566a7f]">{service.name}</h3>
                                <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-bold uppercase ${service.active ? 'bg-[#e8fadf] text-[#71dd37]' : 'bg-[#f2f2f3] text-[#8592a3]'}`}>
                                    {service.active ? 'Active' : 'Draft'}
                                </span>
                            </div>
                            <div className="flex gap-2">
                                <Link
                                    href={`/admin/services/${service.id}`}
                                    className="p-2 bg-neutral-50 rounded-lg text-[#566a7f] hover:bg-[#E83C91] hover:text-white transition-colors"
                                >
                                    <Pencil size={16} />
                                </Link>
                                <button
                                    onClick={async () => {
                                        if (confirm('Are you sure you want to delete this service?')) {
                                            await deleteService(service.id)
                                        }
                                    }}
                                    className="p-2 bg-neutral-50 rounded-lg text-[#ff3e1d] hover:bg-[#ff3e1d] hover:text-white transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>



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
                ))}
            </div>

            {filteredServices.length === 0 && (
                <div className="text-center py-12 text-neutral-500">
                    <p>No services found matching "{searchTerm}"</p>
                </div>
            )}
        </div>
    )
}
