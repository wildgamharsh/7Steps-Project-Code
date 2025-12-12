'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { Check, MapPin, ShieldCheck, Award, TrendingUp, Sparkles, AlertCircle } from 'lucide-react'

export default function LaserPage() {
    return (
        <div className="flex flex-col min-h-screen">

            {/* 1. Hero Section */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-black">
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://dnaroyal.com/wp-content/uploads/2024/12/dna-blog-5.jpg')",
                        opacity: 0.7
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#43334C]/90 via-[#43334C]/40 to-transparent z-10" />

                <div className="container-custom relative z-20 text-center text-white max-w-4xl">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        The Future of Skincare <br /> is Now in Dasuya
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed font-light animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                        Experience Dasuya’s first and only Advanced Laser Clinic. <br className="hidden md:block" />
                        Permanent hair reduction, acne solutions, and skin perfection—right here in your city.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                        <Link href="/contact">
                            <Button size="lg" className="rounded-full px-10 py-7 text-lg bg-[#E83C91] hover:bg-[#d63384] text-white transition-all shadow-lg hover:-translate-y-1">
                                Book a Free Consultation
                            </Button>
                        </Link>
                        <Link href="#treatments">
                            <Button size="lg" variant="outline" className="rounded-full px-10 py-7 text-lg bg-transparent text-white border-white hover:bg-white hover:text-[#43334C] transition-all">
                                View Treatments
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. "First in Dasuya" Highlight (USP) */}
            <section className="py-20 bg-[#F8F4EC]">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-[#E83C91] font-bold tracking-widest uppercase text-sm mb-2 block">Why Travel for Advanced Care?</span>
                        <h2 className="text-4xl font-bold text-[#43334C] mb-6">Pioneering Aesthetic Medicine in Dasuya</h2>
                        <p className="text-lg text-muted-foreground">
                            At 7Steps, we have brought world-class technology to your doorstep, bridging the gap between luxury salon pampering and clinical results.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* USP 1 */}
                        <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-[#FF8FB7]">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#fcf1f7] flex items-center justify-center text-[#E83C91]">
                                <MapPin size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-[#43334C] mb-3">First Laser Clinic in Dasuya</h3>
                            <p className="text-muted-foreground">
                                No more long commutes to Jalandhar or Ludhiana. Professional skin treatments available right here.
                            </p>
                        </div>

                        {/* USP 2 */}
                        <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-[#FF8FB7] transform md:-translate-y-4">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#fcf1f7] flex items-center justify-center text-[#E83C91]">
                                <ShieldCheck size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-[#43334C] mb-3">FDA-Approved Technology</h3>
                            <p className="text-muted-foreground">
                                We use only globally certified, safe, and scientifically proven equipment for all procedures.
                            </p>
                        </div>

                        {/* USP 3 */}
                        <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-[#FF8FB7]">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#fcf1f7] flex items-center justify-center text-[#E83C91]">
                                <Award size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-[#43334C] mb-3">Expert Specialists</h3>
                            <p className="text-muted-foreground">
                                Treatments performed by certified technicians dedicated to your safety and comfort.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Core Service A: Laser Hair Removal */}
            <section id="treatments" className="py-24 bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="order-2 md:order-1">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fcf1f7] text-[#E83C91] font-bold text-sm mb-6">
                                <Sparkles size={16} />
                                <span>Most Popular Service</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#43334C] mb-6 leading-tight">
                                Silky Smooth Skin, <br /><span className="text-[#E83C91]">Permanently.</span>
                            </h2>
                            <h3 className="text-xl text-[#43334C]/80 font-medium mb-6">
                                Say goodbye to waxing, shaving, and ingrown hairs forever.
                            </h3>
                            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                                Experience the freedom of permanent hair reduction. Our advanced laser technology targets hair follicles at the root, preventing future growth without damaging the surrounding skin.
                            </p>

                            <ul className="space-y-4 mb-10">
                                {[
                                    "Custom packages for face, underarms, legs, or full body",
                                    "Painless technology with advanced cooling systems",
                                    "Safe and effective for Indian skin tones"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-[#43334C]">
                                        <div className="w-6 h-6 rounded-full bg-[#E83C91] flex items-center justify-center text-white shrink-0">
                                            <Check size={14} />
                                        </div>
                                        <span className="font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link href="/contact">
                                <Button size="lg" className="rounded-full px-8 py-6 bg-[#43334C] text-white hover:bg-[#2e2335]">
                                    Get a Price Estimate
                                </Button>
                            </Link>
                        </div>

                        <div className="order-1 md:order-2 relative h-[600px] bg-[#fcf1f7] rounded-[40px] overflow-hidden group">
                            <div className="absolute top-8 right-8 bg-white/90 backdrop-blur px-6 py-3 rounded-2xl shadow-lg z-10">
                                <p className="text-[#43334C] font-bold text-lg">90% Reduction</p>
                                <p className="text-muted-foreground text-sm">in 6-8 sessions</p>
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80"
                                alt="Smooth leg skin"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Core Service B: Acne Treatments */}
            <section className="py-24 bg-[#fcf1f7]">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative h-[600px] rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80"
                                alt="Clear skin consultation"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#E83C91] font-bold text-sm mb-6 shadow-sm">
                                <AlertCircle size={16} />
                                <span>Clinical Solutions</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#43334C] mb-6 leading-tight">
                                Clear Skin, <br /><span className="text-[#E83C91]">Restored Confidence.</span>
                            </h2>
                            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                                Acne is more than just a skin condition; it affects how you feel. At 7Steps Laser Clinic, we don't just treat the surface; we target the bacteria and inflammation causing the breakout.
                            </p>

                            <div className="grid gap-6 mb-10">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-[#FF8FB7] transition-all">
                                    <h4 className="text-xl font-bold text-[#43334C] mb-2">Active Acne Control</h4>
                                    <p className="text-muted-foreground">Laser therapy to kill acne-causing bacteria and reduce oil production instantly.</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-[#FF8FB7] transition-all">
                                    <h4 className="text-xl font-bold text-[#43334C] mb-2">Scar Reduction</h4>
                                    <p className="text-muted-foreground">Advanced resurfacing to smooth skin texture and fade old acne marks.</p>
                                </div>
                            </div>

                            <Link href="/contact">
                                <Button size="lg" className="rounded-full px-8 py-6 bg-[#E83C91] text-white hover:bg-[#d63384]">
                                    Consult an Acne Specialist
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Core Service C: Pigmentation */}
            <section className="py-24 bg-gradient-to-b from-white to-[#fcf1f7]">
                <div className="container-custom text-center max-w-4xl mx-auto">
                    <span className="text-[#E83C91] font-bold tracking-widest uppercase text-sm mb-4 block">Advanced Brightening</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#43334C] mb-8">Reveal Your True Radiance</h2>
                    <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
                        Uneven skin tone can make skin look tired and aged. Our laser pigmentation treatments shatter melanin deposits, allowing your body to naturally eliminate them for a brighter, more even complexion.
                    </p>

                    <div className="grid md:grid-cols-3 gap-8 mb-12">
                        {[
                            { title: "Targeted Action", desc: "Treats sun spots, age spots, and melasma with precision." },
                            { title: "Visible Results", desc: "Noticeable brightening and unified skin tone in few sessions." },
                            { title: "Non-Invasive", desc: "Precise targeting that leaves surrounding tissue unharmed." }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-[#fcf1f7]">
                                <h4 className="text-xl font-bold text-[#43334C] mb-3">{item.title}</h4>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <Link href="/contact">
                        <Button size="lg" className="rounded-full px-10 py-7 text-lg bg-[#43334C] text-white hover:bg-[#2e2335] shadow-xl hover:-translate-y-1 transition-all">
                            Start Your Transformation
                        </Button>
                    </Link>
                </div>
            </section>

            {/* 6. Trust & Performance Bar (Metrics) */}
            <section className="py-16 bg-[#43334C] text-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('/assets/pattern.png')] opacity-5"></div>
                <div className="container-custom relative z-10">
                    <div className="grid md:grid-cols-4 gap-12 items-center">
                        <div className="col-span-1 md:col-span-1">
                            <h2 className="text-3xl font-bold mb-2">Real Results, <br /> Real Trust.</h2>
                            <p className="text-white/70">Why Dasuya trusts 7Steps.</p>
                        </div>

                        <div className="col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8 border-l border-white/10 pl-8">
                            <div>
                                <div className="text-5xl font-bold text-[#E83C91] mb-2 flex items-baseline">
                                    500<span className="text-2xl text-white">+</span>
                                </div>
                                <h4 className="text-lg font-bold mb-1">Treatments Performed</h4>
                                <p className="text-sm text-white/60">Successful sessions delivered</p>
                            </div>
                            <div>
                                <div className="text-5xl font-bold text-[#E83C91] mb-2">
                                    0
                                </div>
                                <h4 className="text-lg font-bold mb-1">Safety Complaints</h4>
                                <p className="text-sm text-white/60">Flawless safety record</p>
                            </div>
                            <div>
                                <div className="text-5xl font-bold text-[#E83C91] mb-2 flex items-baseline">
                                    100<span className="text-2xl text-white">%</span>
                                </div>
                                <h4 className="text-lg font-bold mb-1">Client Satisfaction</h4>
                                <p className="text-sm text-white/60">5-Star service rating</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}
