'use client'

import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
    {
        id: 1,
        title: "HydraFacial",
        description: "Experience the ultimate skin detox with our medical-grade HydraFacial. This multi-step treatment cleanses, exfoliates, and extracts impurities while infusing vital nutrients, leaving your skin instantly refreshed, hydrated, and glowing.",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
        link: "/services"
    },
    {
        id: 2,
        title: "Laser Hair Removal",
        description: "Achieve silky-smooth skin with our advanced, FDA-approved laser technology. Our painless and safe treatments effectively target hair follicles for permanent reduction, suitable for all skin types and body areas.",
        image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
        link: "/services#laser"
    },
    {
        id: 3,
        title: "Bridal Makeovers",
        description: "Let our expert makeup artists craft your dream wedding look. From high-definition airbrush makeup to intricate hairstyling, we ensure you look breathtakingly beautiful and radiant for your special day.",
        image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
        link: "/services"
    },
    {
        id: 4,
        title: "Keratin Treatment",
        description: "Transform frizzy, unmanageable hair into sleek, shiny locks with our premium Keratin treatment. This protein-rich formula restores hair health, reduces styling time, and provides long-lasting smoothness and shine.",
        image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
        link: "/services"
    },
    {
        id: 5,
        title: "Weight Loss Plans",
        description: "Achieve your health goals with our personalized, science-backed weight loss programs. Our certified nutritionists create sustainable diet plans tailored to your lifestyle, helping you shed pounds without compromising on energy.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
        link: "/services#nutrition"
    },
    {
        id: 6,
        title: "Nail Art",
        description: "Express your unique style with our creative nail art services. Whether you prefer elegant gel polish, durable extensions, or intricate custom designs, our skilled technicians deliver flawless and long-lasting results.",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
        link: "/services"
    }
]

export function TrendingServices() {
    const [currentIndex, setCurrentIndex] = useState(0)

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % services.length)
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + services.length) % services.length)

    return (
        <section className="py-24 bg-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-[#5d183a] mb-4">Our Trending Services</h2>
                    <p className="text-lg text-muted-foreground">Curated treatments loved by our clients</p>
                </div>

                <div className="relative max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="grid md:grid-cols-2 h-[500px]"
                        >
                            {/* Image Side */}
                            <div
                                className="h-full bg-cover bg-center"
                                style={{ backgroundImage: `url('${services[currentIndex].image}')` }}
                            />

                            {/* Content Side */}
                            <div className="p-12 flex flex-col justify-center bg-white relative">
                                <h3 className="text-3xl font-bold text-[#5d183a] mb-6">{services[currentIndex].title}</h3>
                                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                                    {services[currentIndex].description}
                                </p>
                                <div>
                                    <Link href={services[currentIndex].link}>
                                        <Button className="rounded-full px-8 py-6 bg-[#E83C91] hover:bg-[#d63384] text-white text-lg transition-transform hover:-translate-y-1">
                                            Book Now
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="absolute bottom-8 right-8 flex gap-4 z-10">
                        <button
                            onClick={prevSlide}
                            className="w-12 h-12 rounded-full border-2 border-[#E83C91] text-[#E83C91] flex items-center justify-center hover:bg-[#E83C91] hover:text-white transition-all"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-12 h-12 rounded-full border-2 border-[#E83C91] text-[#E83C91] flex items-center justify-center hover:bg-[#E83C91] hover:text-white transition-all"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <Link href="/services">
                        <Button variant="outline" size="lg" className="rounded-full px-10 py-6 text-lg border-[#E83C91] text-[#E83C91] hover:bg-[#E83C91] hover:text-white">
                            View Full Service Menu
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
