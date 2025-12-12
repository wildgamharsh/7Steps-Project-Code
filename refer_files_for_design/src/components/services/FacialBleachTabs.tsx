'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ServicePricingControl } from './ServicePricingControl'
import { cn } from '@/lib/utils'

interface Service {
    id: string
    name: string
    price: any
    priceLabel?: string | null
    priceRange?: string | null
    duration: number
    [key: string]: any
}

interface Subcategory {
    id: string
    name: string
    services: Service[]
    note?: string | null
}

interface FacialBleachTabsProps {
    subcategories: Subcategory[]
    categoryImages: Record<string, string>
}

// Helper to serialize simple service data if needed
function serializeService(service: any) {
    return {
        ...service,
        price: Number(service.price),
    }
}

export function FacialBleachTabs({ subcategories, categoryImages }: FacialBleachTabsProps) {
    // Default to the first subcategory as active
    const [activeTabId, setActiveTabId] = useState(subcategories[0]?.id)

    const activeCategory = subcategories.find(c => c.id === activeTabId)

    if (!activeCategory) return null

    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                {/* Tabs Header */}
                <div className="mb-12 flex flex-wrap justify-center gap-8">
                    {subcategories.map((category) => {
                        const isActive = activeTabId === category.id
                        return (
                            <button
                                key={category.id}
                                onClick={() => setActiveTabId(category.id)}
                                className={cn(
                                    "relative px-8 py-3 text-lg font-medium transition-all duration-300",
                                    isActive
                                        ? "text-[#E83C91] scale-105"
                                        : "text-neutral-500 hover:text-[#E83C91]"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTabFacial"
                                        className="absolute inset-0 rounded-full border-2 border-[#E83C91] bg-white shadow-lg shadow-[#E83C91]/20"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{category.name}</span>
                            </button>
                        )
                    })}
                </div>

                {/* Content Area */}
                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Services List Card */}
                    <motion.div
                        key={activeTabId}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                        className="rounded-3xl border border-[#E83C91]/30 bg-gradient-to-br from-[#FFD6EA] to-[#FFF0F5] p-8 shadow-2xl shadow-[#E83C91]/10"
                    >
                        <h3 className="mb-6 text-3xl font-bold text-[#43334C]">{activeCategory.name}</h3>
                        {activeCategory.note && (
                            <p className="mb-6 text-neutral-600 bg-white/60 p-4 rounded-xl border border-[#E83C91]/10">
                                {activeCategory.note}
                            </p>
                        )}
                        <div className="max-h-[500px] overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-[#E83C91]/30 scrollbar-track-transparent hover:scrollbar-thumb-[#E83C91]/50">
                            {activeCategory.services.map((service, index) => (
                                <div
                                    key={service.id}
                                    className={cn(
                                        "group/item flex items-center justify-between rounded-xl p-4 transition-all duration-300",
                                        "bg-white border border-[#E83C91]/10 shadow-sm hover:shadow-md hover:border-[#E83C91]/30"
                                    )}
                                >
                                    <div className="flex-1">
                                        <div className="font-semibold text-[#43334C] group-hover/item:text-[#E83C91] transition-colors text-lg">
                                            {service.name}
                                        </div>
                                        {service.priceLabel && (
                                            <div className="text-sm text-[#E83C91]/70 mt-1 font-medium">{service.priceLabel}</div>
                                        )}
                                    </div>

                                    <div className="flex-none pl-4">
                                        <ServicePricingControl
                                            service={serializeService(service)}
                                            customLabels={activeCategory.name === 'Waxing (Hydro / Gel)' ? ['Hydro', 'Lipo Gel'] : undefined}
                                            variant="pink"
                                            theme="light"
                                            priceDetailClassName="text-xl font-bold text-[#E83C91]"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Image Card */}
                    <motion.div
                        key={`${activeTabId}-img`}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        className="relative h-[600px] overflow-hidden rounded-3xl lg:h-auto shadow-2xl shadow-[#E83C91]/20 border-4 border-white"
                    >
                        <img
                            src={categoryImages[activeCategory.name] || categoryImages['Facials']}
                            alt={activeCategory.name}
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#E83C91]/30 to-transparent mix-blend-overlay" />
                        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#43334C]/80 to-transparent">
                            <span className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-medium">
                                Rejuvenating Treatment
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
