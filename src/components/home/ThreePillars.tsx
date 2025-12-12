'use client'

import React from 'react'
import { Scissors, Microscope, HeartPulse, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from "@/lib/utils"

export function ThreePillars() {
    return (
        <section className="py-24 bg-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-[#43334C] mb-4">Complete Wellness Under One Roof</h2>
                    <p className="text-lg text-muted-foreground">Experience our three core pillars of beauty and health</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Pillar 1: Salon */}
                    <div className="group bg-[#fcf1f7] p-10 rounded-3xl text-center border-2 border-transparent transition-all duration-300 hover:-translate-y-2 hover:border-[#FF8FB7] hover:shadow-xl">
                        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#E83C91] to-[#FF8FB7] flex items-center justify-center text-white text-4xl shadow-md">
                            <Scissors size={40} />
                        </div>
                        <h3 className="text-2xl font-bold text-[#43334C] mb-4">Luxury Salon & Spa</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            Expert hairstyling, premium facials, nail art, and relaxing massages designed to make you look and feel your best.
                        </p>
                        <Link href="/services" className="inline-flex items-center font-bold text-[#E83C91] group-hover:gap-2 transition-all">
                            View Services <ArrowRight size={18} className="ml-2" />
                        </Link>
                    </div>

                    {/* Pillar 2: Laser (Featured) */}
                    <div className="group relative bg-gradient-to-br from-[#E83C91] to-[#FF8FB7] p-10 rounded-3xl text-center text-white transform md:scale-105 shadow-2xl transition-all duration-300 hover:-translate-y-2">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-[#E83C91] px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                            First in Dasuya
                        </div>
                        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-white flex items-center justify-center text-[#E83C91] shadow-inner">
                            <Microscope size={40} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Laser & Skin Clinic</h3>
                        <p className="text-white/90 mb-6 leading-relaxed">
                            The first of its kind in Dasuya. Advanced treatments for permanent hair removal, pigmentation, and acne scars.
                        </p>
                        <Link href="/services#laser" className="inline-flex items-center font-bold text-white group-hover:gap-2 transition-all">
                            See Treatments <ArrowRight size={18} className="ml-2" />
                        </Link>
                    </div>

                    {/* Pillar 3: Nutrition */}
                    <div className="group bg-[#fcf1f7] p-10 rounded-3xl text-center border-2 border-transparent transition-all duration-300 hover:-translate-y-2 hover:border-[#FF8FB7] hover:shadow-xl">
                        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#E83C91] to-[#FF8FB7] flex items-center justify-center text-white shadow-md">
                            <HeartPulse size={40} />
                        </div>
                        <h3 className="text-2xl font-bold text-[#43334C] mb-4">Health & Nutrition</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            Expert-led weight loss, weight gain, and therapeutic diet programs to transform your health sustainably.
                        </p>
                        <Link href="/services#nutrition" className="inline-flex items-center font-bold text-[#E83C91] group-hover:gap-2 transition-all">
                            Get Fit Today <ArrowRight size={18} className="ml-2" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
