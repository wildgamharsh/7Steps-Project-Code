'use client'

import { motion } from 'framer-motion'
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

interface LaserServiceSectionProps {
    subcategory: Subcategory
    categoryImage: string
}

// Helper to serialize simple service data
function serializeService(service: any) {
    return {
        ...service,
        price: Number(service.price),
    }
}

export function LaserServiceSection({ subcategory, categoryImage }: LaserServiceSectionProps) {
    return (
        <section className="relative overflow-hidden bg-[#2D1B28] py-16 text-white">
            {/* Ambient Background Effects */}
            <div className="absolute top-0 left-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E83C91]/20 blur-[120px]" />
            <div className="absolute bottom-0 right-0 h-[500px] w-[500px] translate-x-1/2 translate-y-1/2 rounded-full bg-[#FF8FB7]/20 blur-[120px]" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />

            <div className="container relative z-10 mx-auto px-4 md:px-8">
                <div className="mb-12 grid gap-12 lg:grid-cols-2 lg:items-center">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="mt-6 text-5xl font-bold leading-tight md:text-6xl"
                        >
                            <span className="bg-gradient-to-r from-[#FFB3D1] via-white to-[#E83C91] bg-clip-text text-transparent">
                                Permanent Laser
                            </span>
                            <br />
                            Hair Removal
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="mt-6 text-lg text-pink-100/70 max-w-xl"
                        >
                            Experience the future of smooth skin. Our medical-grade Sapphire laser technology offers painless, effective, and permanent hair reduction suitable for all skin types.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="mt-8 grid grid-cols-2 gap-4"
                        >
                            {[
                                {
                                    title: "Painless Treatment",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                    )
                                },
                                {
                                    title: "No Side Effects",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                                    )
                                },
                                {
                                    title: "Qualified Pros",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                    )
                                },
                                {
                                    title: "100% Hygienic",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" /></svg>
                                    )
                                }
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    className="flex items-center gap-3 rounded-lg bg-white/5 p-3 backdrop-blur-sm border border-white/10"
                                >
                                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#E83C91]/20 text-[#FFB3D1]">
                                        {feature.icon}
                                    </div>
                                    <span className="text-sm font-medium text-white">{feature.title}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="relative h-[400px] lg:h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-[#E83C91]/30"
                    >
                        <img
                            src={categoryImage}
                            alt="Laser Treatment"
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2D1B28] via-transparent to-transparent" />

                        {/* Glowing Overlay Effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#E83C91]/20 to-[#FF8FB7]/20 mix-blend-overlay" />
                    </motion.div>
                </div>

                {/* Services Grid - Single Row Horizontal Layout */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {subcategory.services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-[#E83C91]/50 hover:shadow-lg hover:shadow-[#E83C91]/20"
                        >
                            <div className="flex items-center justify-between gap-3">
                                {/* Service Name */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="truncate text-sm font-bold text-white group-hover:text-[#FFB3D1] transition-colors" title={service.area || service.name}>
                                        {service.area || service.name}
                                    </h3>
                                </div>

                                {/* Price */}
                                <div className="whitespace-nowrap text-sm font-bold text-white">
                                    ₹{service.price}
                                </div>

                                {/* Add Button */}
                                <div className="flex-none scale-90 origin-right">
                                    <ServicePricingControl
                                        service={serializeService(service)}
                                        variant="pink"
                                        theme="dark"
                                        priceDetailClassName="hidden"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
