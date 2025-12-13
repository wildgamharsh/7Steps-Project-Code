'use client'

import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

// Variant type matching Prisma model
interface ServiceVariant {
    id: string
    name: string
    price: number
    duration?: number
}

interface Service {
    id: string
    name: string
    price: number
    priceLabel?: string | null
    priceRange?: string | null
    duration: number
    variants?: ServiceVariant[]
}

interface ServicePricingControlProps {
    service: Service
    variant?: 'pink' | 'white'
    theme?: 'light' | 'dark'
    priceDetailClassName?: string
    customLabels?: string[]
}

export function ServicePricingControl({
    service,
    variant = 'pink',
    theme = 'light',
    priceDetailClassName = "text-xl font-bold",
    customLabels
}: ServicePricingControlProps) {
    const { addItem } = useCart()

    // 1. Check for DB Variants (New)
    const hasVariants = service.variants && service.variants.length > 0

    // 2. Check for Legacy String-based Multiple Prices
    const hasLegacyMultiple = !hasVariants && service.priceRange?.includes('/')

    // Determine prices and labels
    let prices: number[] = [service.price]
    let labels: string[] = ['Standard']
    let variantIds: string[] = []

    if (hasVariants) {
        // Sort by price usually
        const sortedVariants = [...service.variants!].sort((a, b) => a.price - b.price)
        prices = sortedVariants.map(v => v.price)
        labels = sortedVariants.map(v => v.name)
        variantIds = sortedVariants.map(v => v.id)
    } else if (hasLegacyMultiple) {
        prices = service.priceRange!.split('/').map(p => parseFloat(p.replace(/[^0-9.]/g, '')))

        // Legacy Labels Logic
        if (customLabels) {
            labels = customLabels
        } else if (prices.length === 3) {
            labels = ['Basic', 'Premium', 'Luxury']
        } else if (prices.length === 2) {
            labels = ['Basic', 'Premium']
        }
    }

    const hasOptions = hasVariants || hasLegacyMultiple

    // State for selected option index
    const [selectedIndex, setSelectedIndex] = useState(0)

    const handleAddToCart = () => {
        const selectedPrice = prices[selectedIndex]
        const label = labels[selectedIndex]
        const variantId = hasVariants ? variantIds[selectedIndex] : undefined

        let finalName = service.name
        if (hasOptions && label !== 'Standard') {
            finalName += ` (${label})`
        } else if (service.priceLabel) {
            finalName += ` (${service.priceLabel})`
        }

        addItem({
            id: variantId ? `${service.id}-${variantId}` : `${service.id}-${selectedIndex}`,
            serviceId: service.id, // Explicitly pass the base service ID
            name: finalName,
            price: selectedPrice,
            duration: (hasVariants && service.variants![selectedIndex].duration) || service.duration || 30,
            variantId
        })
    }

    // Colors based on variant
    const buttonBgClass = variant === 'white'
        ? "bg-white text-[#E83C91] hover:bg-white/90"
        : "bg-[#E83C91] text-white hover:bg-[#D62C7D]"

    // Base button class
    const buttonClass = cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-all hover:scale-105 shadow-sm hover:shadow-md",
        buttonBgClass
    )

    // Render Logic
    if (!hasOptions) {
        return (
            <div className="flex items-center gap-4 w-full justify-end">
                <span className={priceDetailClassName}>
                    {service.priceRange && service.priceRange.toLowerCase().includes('onwards') && !service.priceRange.includes('₹')
                        ? `₹${service.priceRange}`
                        : (service.priceRange || `₹${service.price}`)}
                </span>
                <button
                    onClick={handleAddToCart}
                    className={buttonClass}
                >
                    Add
                </button>
            </div>
        )
    }

    // Multi-option layout (Variants or Legacy)
    return (
        <div className="w-full flex items-center justify-end gap-6">
            {/* Options */}
            <div className="flex flex-wrap gap-x-4 items-center">
                {labels.map((label, idx) => {
                    const isSelected = selectedIndex === idx
                    return (
                        <button
                            key={idx}
                            onClick={() => setSelectedIndex(idx)}
                            className="flex items-center gap-2 group/option outline-none"
                            type="button"
                        >
                            <div className={cn(
                                "h-4 w-4 rounded border flex items-center justify-center transition-colors shadow-sm",
                                theme === 'dark' ? "border-white/60" : "border-neutral-400",
                                isSelected && (theme === 'dark' ? "bg-white border-white" : "bg-[#E83C91] border-[#E83C91]")
                            )}>
                                {isSelected && (
                                    <Check className={cn("h-3 w-3", theme === 'dark' ? "text-[#E83C91]" : "text-white")} />
                                )}
                            </div>

                            <span className={cn(
                                "text-sm transition-colors",
                                theme === 'dark' ? "text-white/80" : "text-neutral-600",
                                isSelected && (theme === 'dark' ? "text-white font-medium" : "text-[#E83C91] font-medium")
                            )}>
                                {label}
                            </span>
                        </button>
                    )
                })}
            </div>

            <span className={priceDetailClassName}>
                ₹{prices[selectedIndex]}
            </span>

            <button
                onClick={handleAddToCart}
                className={buttonClass}
            >
                Add
            </button>
        </div>
    )
}
