'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
    {
        id: 1,
        image: '/assets/image/salon-interior-2.jpg',
        title: 'Redefine Your Beauty',
        subtitle: 'From trendsetting hair transformations to rejuvenating spa therapies, experience world-class pampering',
        overlay: 'rgba(0, 0, 0, 0.5)', // Neutral black overlay
        buttons: [
            { text: 'Explore Salon Menu', href: '/services', variant: 'primary' },
            { text: 'Book Appointment', href: '/book', variant: 'outline' }
        ]
    },
    {
        id: 2,
        image: '/assets/image/services/laser5.jpg',
        title: "Dasuya's First Advanced Laser & Skin Clinic",
        subtitle: 'Say goodbye to unwanted hair and skin concerns with our safe, FDA-approved permanent laser technology',
        overlay: 'rgba(0, 0, 0, 0.4)', // Neutral black overlay
        buttons: [
            { text: 'Book Now', href: '/services#laser', variant: 'primary' },
            { text: 'Learn More', href: '/laser', variant: 'outline' }
        ]
    },
    {
        id: 3,
        image: '/assets/image/services/fitness-1.webp',
        title: 'Beauty Begins from Within',
        subtitle: 'Achieve your ideal weight with personalized diet plans and lifestyle management at our Health & Nutrition Club',
        overlay: 'rgba(0, 0, 0, 0.4)', // Neutral black overlay
        buttons: [
            { text: 'Start Your Journey', href: '/nutrition', variant: 'primary' }
        ]
    }
]

export function HeroSlider() {
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

    return (
        <section className="relative h-screen w-full overflow-hidden bg-black">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                >
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url('${slides[current].image}')`,
                        }}
                    />
                    {/* Color Overlay */}
                    <div
                        className="absolute inset-0"
                        style={{ backgroundColor: slides[current].overlay }}
                    />

                    {/* Content */}
                    <div className="absolute inset-0 flex items-center justify-center text-center px-4">
                        <div className="max-w-4xl">
                            <motion.h1
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2, duration: 0.8 }}
                                className="text-4xl md:text-6xl font-bold text-white mb-6"
                            >
                                {slides[current].title}
                            </motion.h1>
                            <motion.p
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                                className="text-xl md:text-2xl text-white/95 mb-8"
                            >
                                {slides[current].subtitle}
                            </motion.p>
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                                className="flex flex-col sm:flex-row gap-4 justify-center"
                            >
                                {slides[current].buttons.map((btn, idx) => (
                                    <Link key={idx} href={btn.href}>
                                        <Button
                                            size="lg"
                                            className={`rounded-full px-8 py-6 text-lg transition-all shadow-lg hover:-translate-y-1 ${btn.variant === 'primary'
                                                ? 'bg-[#d62c7d] text-white border-2 border-[#d62c7d] hover:bg-white hover:text-[#d62c7d] hover:border-white'
                                                : 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-[#d62c7d]'
                                                }`}
                                        >
                                            {btn.text}
                                        </Button>
                                    </Link>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <button
                onClick={prevSlide}
                className="absolute left-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/20 text-white hover:bg-[#d62c7d] transition-all hidden md:block"
            >
                <ChevronLeft size={24} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/20 text-white hover:bg-[#d62c7d] transition-all hidden md:block"
            >
                <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4">
                {slides.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={`transition-all duration-300 rounded-full ${current === idx
                            ? 'w-8 h-3 bg-white'
                            : 'w-3 h-3 bg-white/50 hover:bg-white/80'
                            }`}
                    />
                ))}
            </div>
        </section>
    )
}
