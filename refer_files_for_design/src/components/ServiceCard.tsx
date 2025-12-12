'use client'

import { Clock, IndianRupee, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/CartContext"

interface ServiceCardProps {
    service: {
        id: string
        name: string
        description: string | null
        price: number
        priceLabel?: string | null
        duration: number
        imageUrl: string | null
    }
}

export function ServiceCard({ service }: ServiceCardProps) {
    const { addItem } = useCart()

    const handleAddToCart = () => {
        addItem({
            id: service.id,
            name: service.name,
            price: Number(service.price),
            duration: service.duration,
            imageUrl: service.imageUrl || undefined
        })
    }

    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-100 flex flex-col">
            <div className="aspect-video relative overflow-hidden">
                <img
                    src={service.imageUrl || "https://images.unsplash.com/photo-1560066984-12186d30b71d?auto=format&fit=crop&q=80"}
                    alt={service.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
            </div>

            <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-neutral-900">{service.name}</h3>
                    <div className="flex items-center text-[#8b2457] font-semibold bg-[#8b2457]/10 px-3 py-1 rounded-full text-sm shrink-0 ml-2">
                        {service.priceLabel ? (
                            <span>{service.priceLabel}</span>
                        ) : (
                            <>
                                <IndianRupee size={14} />
                                <span>{Number(service.price)}</span>
                            </>
                        )}
                    </div>
                </div>

                <p className="text-neutral-500 mb-6 flex-1 line-clamp-3">{service.description}</p>

                <div className="flex items-center justify-between pt-4 border-t border-neutral-100 mt-auto">
                    <div className="flex items-center text-neutral-400 text-sm">
                        <Clock size={16} className="mr-1" />
                        <span>{service.duration} mins</span>
                    </div>

                    <Button
                        onClick={handleAddToCart}
                        className="bg-neutral-900 hover:bg-[#8b2457] text-white rounded-lg transition-colors gap-2"
                    >
                        <ShoppingBag size={16} />
                        Add to Cart
                    </Button>
                </div>
            </div>
        </div>
    )
}
