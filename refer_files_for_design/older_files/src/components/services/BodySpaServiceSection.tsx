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

interface BodySpaServiceSectionProps {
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

export function BodySpaServiceSection({ subcategory, categoryImage }: BodySpaServiceSectionProps) {
    return (
        <section className="relative overflow-hidden rounded-3xl bg-[#FFF5F9] py-16 text-[#43334c] shadow-2xl my-16">
            {/* Ambient Background Effects */}
            <div className="absolute top-0 right-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-200/40 blur-[120px]" />
            <div className="absolute bottom-0 left-0 h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full bg-rose-200/40 blur-[120px]" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150 mix-blend-overlay" />

            <div className="container relative z-10 mx-auto px-4 md:px-8">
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
                            Relax & Rejuvenate
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="mt-6 text-4xl font-bold leading-tight md:text-5xl"
                        >
                            <span className="bg-gradient-to-r from-[#43334c] via-rose-700 to-pink-600 bg-clip-text text-transparent">
                                Body & Spa
                            </span>
                            <br />
                            Treatments
                        </motion.h2>

                        {subcategory.note && (
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="mt-4 text-gray-600"
                            >
                                {subcategory.note}
                            </motion.p>
                        )}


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
                                alt="Body Spa"
                                className="h-full w-full object-cover"
                            />
                            {/* Gradient Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#230812] via-transparent to-transparent opacity-60" />
                            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-rose-500/20 mix-blend-overlay" />
                        </motion.div>

                        {/* Feature Grid - 2x2 Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                {
                                    title: "Deep Relaxation",
                                    desc: "Melt away stress and tension",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a10 10 0 1 0-8.45-4.57" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>
                                    )
                                },
                                {
                                    title: "Aromatic Oils",
                                    desc: "Premium essential oils for treatments",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2h4" /><path d="M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7" /><path d="M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 9" /><path d="m10 2 2.5 7.5L14 8l-1.5 1.5" /><path d="M10 2 8 8l1.5 1.5" /></svg>
                                    )
                                },
                                {
                                    title: "Therapeutic",
                                    desc: "Expert techniques for pain relief",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                                    )
                                },
                                {
                                    title: "Rejuvenating",
                                    desc: "Restore your body's natural balance",
                                    icon: (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>
                                    )
                                },
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    className="flex flex-col items-center text-center gap-3 rounded-xl bg-white/50 p-4 border border-pink-100 hover:bg-white transition-all shadow-sm hover:shadow-md"
                                >
                                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[#230812] text-sm">{feature.title}</h4>
                                        <p className="text-xs text-gray-600 mt-1">{feature.desc}</p>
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
