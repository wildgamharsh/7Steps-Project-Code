'use client'

import { motion } from 'framer-motion'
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

interface MakeupServicesGridProps {
    subcategory: Subcategory
    categoryImage: string
}

// Helper to serialize simple service data if needed
function serializeService(service: any) {
    return {
        ...service,
        price: Number(service.price),
    }
}

const makeupDescriptions: Record<string, string> = {
    "Party Makeup": "Glamorous look for special occasions with long-lasting finish.",
    "Advance Party Makeup": "High-definition party look with advanced contouring and techniques.",
    "Party Hairstyle Bun": "Elegant bun styling suitable for parties and formal events.",
    "Advance Party Hairstyle": "Intricate and trendy hairstyles using advanced styling tools.",
    "Bridal Makeup HD": "Flawless High-Definition makeup perfect for photography.",
    "Bridal Makeup Airbrush": "Lightweight, long-lasting airbrush finish for a natural radiant glow.",
    "Engagement Makeup": "Soft yet stunning makeup specifically designed for your engagement ring ceremony.",
    "Loose Hair Styling": "Beautiful open hair styling with curls, waves, or straightening.",
    "Roka Ceremony": "Subtle and elegant makeup perfect for the Roka ceremony.",
    "Reception": "Bold and glamorous makeup to make you shine at your reception.",
    "Saree Draping": "Professional saree draping in various traditional and modern styles.",
    "Dupatta Setting": "Perfect dupatta pinning and setting to complement your outfit."
}

const makeupImages: Record<string, string> = {
    "Party Makeup": "https://i.ytimg.com/vi/wH-zJjbQUxg/maxresdefault.jpg",
    "Advance Party Makeup": "https://i-media.vyaparify.com/vcards/blogs/70973/a-complete-makeup-routine-guide-for-all-skin-types_6347d9af652ca-(1).jpg",
    "Party Hairstyle Bun": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJAO9e4YeveaF8LNmxAIJepfdBjsKL1tfV_w&s",
    "Advance Party Hairstyle": "https://myhomesalon.in/wp-content/uploads/2023/06/istockphoto-1147811403-612x612-1.jpg",
    "Bridal Makeup HD": "https://www.khoobsurat.in/uploaded-files/product-images/thumbs/Airbrush-Makeup127-thumbs-500X500.jpg",
    "Bridal Makeup Airbrush": "/assets/image/makeup/bridal.png",
    "Saree Draping": "https://cdn.shopify.com/s/files/1/0277/8841/0914/files/VamaDesigns1117_1080x_34baf0d6-531b-49a4-97c0-7440479f86e9_480x480.jpg?v=1703425192",
    "Dupatta Setting": "/assets/image/makeup/dupatta.png",
    "Engagement Makeup": "/assets/image/makeup/engagement.jpeg",
    "Loose Hair Styling": "/assets/image/makeup/loose hair 1.jpeg",
    "Reception": "/assets/image/makeup/reception look.png",
    "Roka Ceremony": "/assets/image/makeup/roka 1.jpeg"
}

export function MakeupServicesGrid({ subcategory, categoryImage }: MakeupServicesGridProps) {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4">

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {subcategory.services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-neutral-100 bg-white shadow-lg transition-all hover:-translate-y-1 hover:border-[#E83C91]/30 hover:shadow-xl hover:shadow-[#E83C91]/10"
                        >
                            <div className="relative h-48 overflow-hidden bg-gray-100">
                                {/* Placeholder gradient or actual image if dynamic later */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#E83C91]/10 to-[#43334C]/5" />
                                <img
                                    src={makeupImages[service.name] || categoryImage}
                                    alt={service.name}
                                    className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                            </div>

                            <div className="flex flex-1 flex-col p-6">
                                <h3 className="mb-2 text-xl font-bold text-[#43334C] group-hover:text-[#E83C91] transition-colors">
                                    {service.name}
                                </h3>
                                <p className="mb-6 flex-1 text-sm text-neutral-500">
                                    {makeupDescriptions[service.name] || "Expert styling for a flawless look."}
                                </p>

                                <div className="mt-auto flex items-center justify-between border-t border-neutral-100 pt-4">
                                    <ServicePricingControl
                                        service={serializeService(service)}
                                        variant="pink"
                                        theme="light"
                                        priceDetailClassName="text-2xl font-bold text-[#E83C91]"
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
