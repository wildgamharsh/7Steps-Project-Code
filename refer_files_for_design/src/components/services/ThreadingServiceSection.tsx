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
                <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
                    {/* Left Column: Heading & Services List */}
                    <div>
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
                            className="mt-4 text-gray-600"
                        >
                            Enhance your natural beauty with our expert threading services. gentle, precise, and defined.
                        </motion.p>

                        {/* Pricing List */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="mt-8 space-y-3"
                        >
                            {subcategory.services.slice(0, 6).map((service, index) => (
                                <motion.div
                                    key={service.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + (index * 0.1) }}
                                    className="group flex items-center justify-between rounded-xl border border-pink-200/50 bg-white/60 p-3 pr-4 backdrop-blur-sm transition-all hover:bg-white hover:shadow-lg hover:shadow-pink-200/50 hover:border-pink-300"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-colors">
                                            <span className="text-sm font-bold">{index + 1}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-[#230812] group-hover:text-pink-700 transition-colors">
                                                {service.name}
                                            </span>
                                            <span className="text-sm font-medium text-pink-600">
                                                ₹{service.price}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center">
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

                    {/* Right Column: Image & Feature Grid */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="relative h-[400px] w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-pink-900/50"
                        >
                            <img
                                src={categoryImage}
                                alt="Threading Services"
                                className="h-full w-full object-cover"
                            />
                            {/* Gradient Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#230812] via-transparent to-transparent opacity-60" />
                            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-rose-500/20 mix-blend-overlay" />
                        </motion.div>

                        {/* Feature Grid - 1 Col, 4 Rows */}
                        <div className="grid gap-4">
                            {[
                                {
                                    title: "100% Hygienic",
                                    desc: "Single-use antibacterial cotton thread",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                    )
                                },

                                {
                                    title: "Precision Shape",
                                    desc: "Expertly defined arches and clean lines",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="22" y1="12" x2="18" y2="12" /><line x1="6" y1="12" x2="2" y2="12" /><line x1="12" y1="6" x2="12" y2="2" /><line x1="12" y1="22" x2="12" y2="18" /></svg>
                                    )
                                },
                                {
                                    title: "Skin Friendly",
                                    desc: "Gentle method safe for sensitive skin",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z" /></svg>
                                    )
                                },
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    className="flex items-center gap-4 rounded-xl bg-white/50 p-4 border border-pink-100 hover:bg-white transition-all shadow-sm hover:shadow-md"
                                >
                                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[#230812]">{feature.title}</h4>
                                        <p className="text-sm text-gray-600">{feature.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
