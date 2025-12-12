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

interface ThreadingServiceSectionProps {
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

export function ThreadingServiceSection({ subcategory, categoryImage }: ThreadingServiceSectionProps) {
    return (
        <section className="relative overflow-hidden rounded-3xl bg-[#FFF5F9] py-16 text-[#230812] shadow-2xl my-16">
            {/* Ambient Background Effects */}
            <div className="absolute top-0 right-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-200/40 blur-[120px]" />
            <div className="absolute bottom-0 left-0 h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full bg-rose-200/40 blur-[120px]" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150 mix-blend-overlay" />

            <div className="container relative z-10 mx-auto px-8">
                {/* Floating Image Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative mb-8 w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-pink-900/50 lg:float-right lg:ml-12 lg:mb-4 lg:w-[45%] h-[500px]"
                >
                    <img
                        src={categoryImage}
                        alt="Threading Services"
                        className="h-full w-full object-cover"
                    />

                    {/* Gradient Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#230812] via-transparent to-transparent opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-rose-500/20 mix-blend-overlay" />

                    {/* Floating Badge on Image */}
                    <div className="absolute bottom-6 left-6 right-6">
                        <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-md border border-white/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-rose-200 uppercase tracking-wider">Expert Touch</p>
                                    <p className="text-xl font-bold text-white mt-1">Painless & Precise</p>
                                </div>
                                <div className="h-10 w-10 rounded-full bg-white text-pink-600 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" /><line x1="16" y1="8" x2="2" y2="22" /><line x1="17.5" y1="15" x2="9" y2="15" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Content That Flows */}
                <div className="relative">
                    {/* Header Section */}
                    <div className="mb-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 rounded-full border border-pink-600/30 bg-pink-600/10 px-4 py-2 text-sm font-medium text-pink-700 backdrop-blur-sm"
                        >
                            <span className="text-lg">✨</span>
                            Precision Artistry
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="mt-6 text-4xl font-bold leading-tight md:text-5xl"
                        >
                            <span className="bg-gradient-to-r from-[#230812] via-rose-700 to-pink-600 bg-clip-text text-transparent">
                                Perfectly Shaped
                            </span>
                            <br />
                            Brows & Faces
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="mt-4 text-gray-600 max-w-xl"
                        >
                            Enhance your natural beauty with our expert threading services. gentle, precise, and defined.
                        </motion.p>
                    </div>

                    {/* Services List - now flows around the float */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="space-y-3"
                    >
                        {subcategory.services.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + (index * 0.05) }}
                                className="group flex items-center justify-between rounded-xl border border-pink-200/50 bg-white/60 p-3 pr-4 backdrop-blur-sm transition-all hover:bg-white hover:shadow-lg hover:shadow-pink-200/50 hover:border-pink-300 w-full"
                            >
                                <div className="flex items-center gap-4 flex-1 min-w-0">
                                    <div className="flex bg-pink-100 text-pink-600 h-10 w-10 flex-none items-center justify-center rounded-full group-hover:bg-pink-600 group-hover:text-white transition-colors">
                                        <span className="text-sm font-bold">{index + 1}</span>
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="font-semibold text-[#230812] group-hover:text-pink-700 transition-colors truncate">
                                            {service.name}
                                        </span>
                                        <span className="text-sm font-medium text-pink-600">
                                            ₹{service.price}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center pl-4">
                                    <ServicePricingControl
                                        service={serializeService(service)}
                                        variant="pink"
                                        theme="light"
                                        priceDetailClassName="hidden"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Clearfix to ensure container respects float height if content is shorter */}
            <div className="clear-both" />
        </section>
    )
}
