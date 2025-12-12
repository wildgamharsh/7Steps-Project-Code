'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ServicePricingControl } from './ServicePricingControl'
import { cn } from '@/lib/utils'

interface Service {
    id: string
    name: string
    price: number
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

interface ManiPediTabsProps {
    manicure: Subcategory
    pedicure: Subcategory
    categoryImages: Record<string, string>
}

// Helper to serialize simple service data if needed
function serializeService(service: any) {
    return {
        ...service,
        price: Number(service.price),
    }
}

export function ManiPediTabs({ manicure, pedicure, categoryImages }: ManiPediTabsProps) {
    const [activeTab, setActiveTab] = useState<'Manicure' | 'Pedicure'>('Manicure')

    const activeCategory = activeTab === 'Manicure' ? manicure : pedicure
    const activeImage = categoryImages[activeTab]

    return (
        <section className="py-16 bg-[#FDFBF7]">
            <div className="container mx-auto px-4">
                <div className="mb-12 text-center">
                    <span className="mb-4 inline-block rounded-full bg-[#E83C91]/10 px-4 py-2 text-sm font-semibold text-[#E83C91]">
                        👐 Hands & Feet Care
                    </span>
                    <h2 className="text-4xl font-bold text-[#43334C] mb-8">Nail Care Services</h2>

                    {/* Tab Toggle */}
                    <div className="inline-flex rounded-full bg-white p-2 shadow-md">
                        {['Manicure', 'Pedicure'].map((tab) => {
                            const isActive = activeTab === tab
                            return (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab as 'Manicure' | 'Pedicure')}
                                    className={cn(
                                        "relative rounded-full px-8 py-3 text-lg font-bold transition-all duration-300",
                                        isActive ? "text-white" : "text-neutral-500 hover:text-[#43334C]"
                                    )}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeManiPediTab"
                                            className="absolute inset-0 rounded-full bg-[#E83C91]"
                                            initial={false}
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative z-10">{tab}</span>
                                </button>
                            )
                        })}
                    </div>
                </div>

                <div className="grid gap-12 lg:grid-cols-2 items-start">
                    {/* Image Side */}
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative h-[600px] overflow-hidden rounded-[2rem] shadow-2xl"
                    >
                        <img
                            src={activeImage}
                            alt={activeTab}
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#43334C]/60 via-transparent to-transparent" />
                        <div className="absolute bottom-8 left-8 text-white">
                            <h3 className="text-3xl font-bold mb-2">{activeTab} Services</h3>
                            <p className="opacity-90 max-w-md">
                                {activeTab === 'Manicure'
                                    ? "Treat your hands to the luxury they deserve with our premium manicure services."
                                    : "Relax and rejuvenate your tired feet with our specialized pedicure treatments."}
                            </p>
                        </div>
                    </motion.div>

                    {/* Services List Side */}
                    <motion.div
                        key={`${activeTab}-list`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="bg-white rounded-[2rem] p-8 shadow-xl border border-neutral-100"
                    >
                        {activeCategory.note && (
                            <div className="mb-6 rounded-xl bg-[#FFF5F9] p-4 text-[#E83C91] border border-[#E83C91]/20">
                                <p className="font-medium">Note: {activeCategory.note}</p>
                            </div>
                        )}

                        <div className="space-y-6">
                            {activeCategory.services.map((service, index) => (
                                <div
                                    key={service.id}
                                    className={cn(
                                        "group flex items-center justify-between py-4 transition-all hover:pl-2",
                                        index !== activeCategory.services.length - 1 && "border-b border-neutral-100"
                                    )}
                                >
                                    <div>
                                        <h4 className="text-lg font-bold text-[#43334C] group-hover:text-[#E83C91] transition-colors">
                                            {service.name}
                                        </h4>
                                        {service.priceLabel && (
                                            <span className="text-sm text-neutral-400">{service.priceLabel}</span>
                                        )}
                                    </div>
                                    <ServicePricingControl
                                        service={serializeService(service)}
                                        variant="pink"
                                        theme="light"
                                        priceDetailClassName="text-xl font-bold text-[#43334C]"
                                    />
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
