'use client'

import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface Service {
    id: string
    name: string
    price: number
    priceLabel?: string | null
    priceRange?: string | null
    duration: number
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

    // Check if we have multiple prices
    const hasMultiplePrices = service.priceRange?.includes('/')

    // Parse prices if multiple
    const prices = hasMultiplePrices
        ? service.priceRange!.split('/').map(p => parseFloat(p.replace(/[^0-9.]/g, '')))
        : [service.price]

    // Determine labels based on count or custom
    const getLabels = (count: number) => {
        if (customLabels) return customLabels
        if (count === 3) return ['Basic', 'Premium', 'Luxury']
        if (count === 2) return ['Basic', 'Premium']
        return ['Standard']
    }

    const labels = getLabels(prices.length)

    // State for selected option index
    const [selectedIndex, setSelectedIndex] = useState(0)

    const handleAddToCart = () => {
        const selectedPrice = prices[selectedIndex]
        const label = labels[selectedIndex]

        let finalName = service.name
        if (hasMultiplePrices && label !== 'Standard') {
            finalName += ` (${label})`
        } else if (service.priceLabel) {
            finalName += ` (${service.priceLabel})`
        }

        addItem({
            id: `${service.id}-${selectedIndex}`,
            name: finalName,
            price: selectedPrice,
            duration: service.duration || 30,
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
    // If not multiple, just render simple layout
    if (!hasMultiplePrices) {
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

    // Multi-price layout
    return (
        <div className="w-full flex items-center justify-end gap-6">
            {/* Checkbox Options */}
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
