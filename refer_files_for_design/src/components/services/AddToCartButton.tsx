'use client'

import { useCart } from '@/context/CartContext'
import { toast } from 'sonner'

interface Service {
    id: string
    name: string
    price: any
    priceLabel?: string | null
    priceRange?: string | null
    duration: number
}

interface ServiceButtonProps {
    service: Service
    variant?: 'pink' | 'white'
}

export function AddToCartButton({ service, variant = 'pink' }: ServiceButtonProps) {
    const { addItem } = useCart()

    const handleAddToCart = () => {
        // Parse price - handle Decimal type from Prisma
        const price = typeof service.price === 'object' && service.price !== null
            ? parseFloat(service.price.toString())
            : parseFloat(service.price)

        addItem({
            id: service.id,
            name: service.priceLabel ? `${service.name} (${service.priceLabel})` : service.name,
            price: price,
            duration: service.duration || 30,
        })
    }

    const buttonClasses = variant === 'white'
        ? "rounded-full bg-white px-4 py-2 text-sm font-medium text-[#E83C91] opacity-0 transition-all group-hover/item:opacity-100"
        : "rounded-full bg-[#E83C91] px-4 py-2 text-sm font-medium text-white opacity-0 transition-all group-hover/item:opacity-100 group-hover/card:opacity-100 group-hover/glass:opacity-100"

    return (
        <button
            onClick={handleAddToCart}
            className={buttonClasses}
        >
            Add
        </button>
    )
}
