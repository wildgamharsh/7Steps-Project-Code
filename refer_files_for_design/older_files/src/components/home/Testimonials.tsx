'use client'

import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const reviews = [
    {
        id: 1,
        name: "Simran K.",
        text: "Finally a good laser clinic in Dasuya! I have taken 3 sessions for laser hair removal and the results are amazing. Totally painless.",
        initial: "S",
        rating: 5
    },
    {
        id: 2,
        name: "Rohit S.",
        text: "I joined their nutrition club for weight loss. I lost 5kg in a month just by correcting my diet. Highly recommend!",
        initial: "R",
        rating: 5
    },
    {
        id: 3,
        name: "Priya M.",
        text: "Best salon for hair color. The staff is very professional and the ambiance is pure luxury.",
        initial: "P",
        rating: 5
    }
]

export function Testimonials() {
    const [current, setCurrent] = useState(0)

    const nextReview = () => setCurrent((prev) => (prev + 1) % reviews.length)
    const prevReview = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length)

    return (
        <section className="py-24 bg-[#fcf1f7]">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-[#5d183a] mb-4">Client Stories</h2>
                    <p className="text-lg text-muted-foreground">Hear what our clients have to say about their experience</p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-3xl p-12 shadow-xl relative"
                        >
                            <Quote className="text-[#E83C91] w-12 h-12 mb-6" />

                            <p className="text-xl md:text-2xl text-[#5d183a] italic leading-relaxed mb-8">
                                "{reviews[current].text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#8b2457] to-[#ef77b2] flex items-center justify-center text-white text-2xl font-bold">
                                    {reviews[current].initial}
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-[#5d183a]">{reviews[current].name}</h4>
                                    <div className="flex gap-1 text-yellow-400">
                                        {[...Array(reviews[current].rating)].map((_, i) => (
                                            <Star key={i} size={16} fill="currentColor" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Controls */}
                    <button
                        onClick={prevReview}
                        className="absolute top-1/2 -left-4 md:-left-16 -translate-y-1/2 w-12 h-12 rounded-full bg-[#E83C91] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={nextReview}
                        className="absolute top-1/2 -right-4 md:-right-16 -translate-y-1/2 w-12 h-12 rounded-full bg-[#E83C91] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    )
}
