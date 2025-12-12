'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { Check, Scale, Dumbbell, Activity, Utensils, ClipboardCheck, ArrowRight, TrendingUp, Sparkles, Leaf } from 'lucide-react'

export default function NutritionPage() {
    return (
        <div className="flex flex-col min-h-screen">

            {/* 1. Hero Section (Lifestyle Theme) */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-white">
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/assets/image/Mom-exercising.png')",
                        backgroundPosition: "center 20%"
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/50 to-transparent z-10" />

                <div className="container-custom relative z-20 grid md:grid-cols-2">
                    <div className="max-w-2xl animate-in fade-in slide-in-from-left duration-1000">
                        <span className="inline-block px-4 py-2 rounded-full bg-[#F1F8E9] text-[#558B2F] font-bold text-sm mb-6 border border-[#DCEDC8]">
                            Dasuya's Premier Health Club
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold text-[#43334C] mb-6 leading-tight">
                            Beauty Begins <br /> on the <span className="text-[#689F38]">Inside.</span>
                        </h1>
                        <p className="text-xl text-[#43334C]/80 mb-10 leading-relaxed font-light">
                            Achieve your ideal weight and vibrant energy with our personalized plans.
                            We don't just count calories; we nourish your body to help you glow from within.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6">
                            <Link href="#analysis">
                                <Button size="lg" className="rounded-full px-10 py-7 text-lg bg-[#689F38] hover:bg-[#558B2F] text-white transition-all shadow-lg hover:-translate-y-1">
                                    Book My Free Body Checkup
                                </Button>
                            </Link>
                            <Link href="#success">
                                <Button size="lg" variant="outline" className="rounded-full px-10 py-7 text-lg bg-white border-[#689F38] text-[#689F38] hover:bg-[#F1F8E9] transition-all">
                                    View Success Stories
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Core Programmes (Services) */}
            <section className="py-24 bg-[#F8F4EC]">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-[#689F38] font-bold tracking-widest uppercase text-sm mb-2 block">Your Goal, Your Plan</span>
                        <h2 className="text-4xl font-bold text-[#43334C] mb-6">Science-Backed Nutrition Roadmaps</h2>
                        <p className="text-lg text-muted-foreground">
                            Whether you want to lose, gain, or maintain—we have a customized path for you.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Program 1: Weight Loss */}
                        <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group border-t-4 border-transparent hover:border-[#689F38]">
                            <div className="w-20 h-20 mb-8 rounded-2xl bg-[#F1F8E9] group-hover:bg-[#689F38] transition-colors flex items-center justify-center text-[#689F38] group-hover:text-white">
                                <Scale size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-[#43334C] mb-4">Weight Loss</h3>
                            <p className="text-muted-foreground mb-8 leading-relaxed">
                                Shed excess weight naturally without starvation. We focus on fat loss and metabolic health to reveal the new you.
                            </p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-2 text-sm text-[#43334C]">
                                    <Check size={16} className="text-[#689F38]" /> No Starvation Diets
                                </li>
                                <li className="flex items-center gap-2 text-sm text-[#43334C]">
                                    <Check size={16} className="text-[#689F38]" /> Fat Loss Focus
                                </li>
                            </ul>
                        </div>

                        {/* Program 2: Weight Gain */}
                        <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group border-t-4 border-transparent hover:border-[#FFB74D]">
                            <div className="w-20 h-20 mb-8 rounded-2xl bg-[#FFF3E0] group-hover:bg-[#FFB74D] transition-colors flex items-center justify-center text-[#FFB74D] group-hover:text-white">
                                <Dumbbell size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-[#43334C] mb-4">Weight Gain</h3>
                            <p className="text-muted-foreground mb-8 leading-relaxed">
                                Struggling to put on mass? Our plans help you build healthy weight and muscle strength through nutrient-dense additions.
                            </p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-2 text-sm text-[#43334C]">
                                    <Check size={16} className="text-[#FFB74D]" /> Healthy Muscle Gain
                                </li>
                                <li className="flex items-center gap-2 text-sm text-[#43334C]">
                                    <Check size={16} className="text-[#FFB74D]" /> High-Calorie Plans
                                </li>
                            </ul>
                        </div>

                        {/* Program 3: Maintenance */}
                        <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 group border-t-4 border-transparent hover:border-[#43334C]">
                            <div className="w-20 h-20 mb-8 rounded-2xl bg-[#F3E5F5] group-hover:bg-[#43334C] transition-colors flex items-center justify-center text-[#43334C] group-hover:text-white">
                                <Activity size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-[#43334C] mb-4">Weight Management</h3>
                            <p className="text-muted-foreground mb-8 leading-relaxed">
                                You’ve worked hard to get fit; we help you stay there. Sustainable lifestyle strategies to maintain your ideal weight forever.
                            </p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-2 text-sm text-[#43334C]">
                                    <Check size={16} className="text-[#43334C]" /> Lifestyle Coaching
                                </li>
                                <li className="flex items-center gap-2 text-sm text-[#43334C]">
                                    <Check size={16} className="text-[#43334C]" /> Long-term Results
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Personalized Approach */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="absolute right-0 top-0 w-1/3 h-full bg-[#F1F8E9] skew-x-12 opacity-50 z-0" />
                <div className="container-custom relative z-10">
                    <div className="grid md:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#43334C] mb-8 leading-tight">
                                No Fad Diets. <br /> Just <span className="text-[#689F38]">Personal Nutrition.</span>
                            </h2>
                            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                                Every body is unique. A plan that works for your friend might not work for you. At 7Steps, we analyze your lifestyle, food preferences, and metabolic rate to create a Personalized Nutrition Plan that fits your life.
                            </p>

                            <div className="space-y-8">
                                <div className="flex gap-5">
                                    <div className="w-12 h-12 rounded-full bg-[#F1F8E9] flex items-center justify-center text-[#689F38] shrink-0">
                                        <Utensils size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[#43334C] mb-2">Custom Meal Planning</h4>
                                        <p className="text-muted-foreground">Delicious, easy-to-make recipes using local ingredients you love.</p>
                                    </div>
                                </div>
                                <div className="flex gap-5">
                                    <div className="w-12 h-12 rounded-full bg-[#F1F8E9] flex items-center justify-center text-[#689F38] shrink-0">
                                        <Sparkles size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-[#43334C] mb-2">Holistic Wellness</h4>
                                        <p className="text-muted-foreground">We balance nutrition to improve your skin glow, hair health, and sleep.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10">
                                <Link href="/contact">
                                    <Button className="rounded-full px-8 py-6 bg-[#43334C] text-white hover:bg-[#2e2335]">
                                        Get Your Custom Plan
                                    </Button>
                                </Link>
                            </div>
                        </div>
                        <div className="relative rounded-[50px] overflow-hidden shadow-2xl h-[600px]">
                            <img
                                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80"
                                alt="Healthy Nutrition"
                                className="w-full h-full object-cover"
                            />
                            {/* Floating Card */}
                            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur p-6 rounded-3xl shadow-xl">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#689F38] flex items-center justify-center text-white font-bold">
                                        98%
                                    </div>
                                    <div>
                                        <p className="font-bold text-[#43334C]">Success Rate</p>
                                        <p className="text-xs text-muted-foreground">Clients reaching goal weight</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Lead Magnet: Body Analysis (Functional/Tech Design) */}
            <section id="analysis" className="py-24 bg-[#43334C] text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/assets/grid-pattern.png')] opacity-10" />

                <div className="container-custom relative z-10">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="inline-block px-4 py-1 rounded-full bg-[#689F38] text-white text-xs font-bold mb-6 tracking-wide">
                                COMPLIMENTARY SERVICE ($0 COST)
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">
                                The Science of You: <br /> Free Full-Body Analysis
                            </h2>
                            <p className="text-xl text-gray-300 mb-10 font-light">
                                Effective change starts with accurate data. Using advanced bio-sensing technology, we analyze key health indicators to build your roadmap.
                            </p>

                            <div className="grid gap-6">
                                {[
                                    { label: "Body Age", desc: "Is your body aging faster than you are?" },
                                    { label: "Visceral Fat", desc: "Measure hidden fat around vital organs." },
                                    { label: "Metabolic Rate", desc: "How many calories you burn naturally." },
                                    { label: "BMI", desc: "Calculated assessment of healthy weight." }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                                        <div className="mt-1 w-2 h-2 rounded-full bg-[#689F38]" />
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">{item.label}</h4>
                                            <p className="text-sm text-gray-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10">
                                <Link href="/contact">
                                    <Button size="lg" className="w-full sm:w-auto rounded-full px-12 py-8 text-xl bg-[#689F38] hover:bg-[#558B2F] text-white shadow-[0_0_30px_rgba(104,159,56,0.5)] animate-pulse hover:animate-none">
                                        Claim Free Analysis
                                    </Button>
                                </Link>
                                <p className="mt-4 text-sm text-gray-500 text-center sm:text-left">
                                    *Limited slots available per day. No obligation to purchase.
                                </p>
                            </div>
                        </div>

                        {/* Tech Visual */}
                        <div className="relative h-[600px] flex items-center justify-center">
                            <div className="relative w-full h-[500px] bg-gradient-to-tr from-[#2e2335] to-[#43334C] rounded-[40px] border border-white/20 p-8 flex flex-col items-center justify-center shadow-2xl">
                                <div className="w-64 h-64 rounded-full border-4 border-[#689F38] flex items-center justify-center relative mb-8">
                                    <div className="text-center">
                                        <p className="text-gray-400 text-sm uppercase tracking-widest">Your Body Score</p>
                                        <p className="text-6xl font-bold text-white mt-2">--</p>
                                    </div>
                                    <div className="absolute top-0 right-0 w-4 h-4 rounded-full bg-[#689F38] shadow-[0_0_15px_#689F38]" />
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-16 flex items-center px-6 justify-between">
                                    <span className="text-gray-300">Analysis Progress</span>
                                    <div className="flex gap-2">
                                        <div className="w-2 h-2 rounded-full bg-[#689F38] animate-bounce" />
                                        <div className="w-2 h-2 rounded-full bg-[#689F38] animate-bounce delay-100" />
                                        <div className="w-2 h-2 rounded-full bg-[#689F38] animate-bounce delay-200" />
                                    </div>
                                </div>
                                <p className="mt-8 text-center text-gray-400">
                                    Get your 100% personalized report <br /> in just 15 minutes.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Metrics & Trust Bar */}
            <section id="success" className="py-16 bg-[#F1F8E9]">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-[#43334C]">Transformations That Speak</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "500+", label: "Kgs Lost", icon: Scale },
                            { value: "200+", label: "Happy Clients", icon: TrendingUp },
                            { value: "100%", label: "Natural Methods", icon: Leaf },
                            { value: "4", label: "Expert Coaches", icon: ClipboardCheck }
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center text-[#689F38] shadow-sm">
                                    <stat.icon size={30} />
                                </div>
                                <p className="text-4xl font-bold text-[#43334C] mb-2">{stat.value}</p>
                                <p className="text-muted-foreground font-medium">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Ecosystem Cross-Sell */}
            <section className="py-24 bg-white">
                <div className="container-custom">
                    <div className="bg-[#43334C] rounded-[40px] p-12 md:p-20 text-white relative overflow-hidden">
                        {/* Background Decoration */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#E83C91] rounded-full blur-[150px] opacity-20" />

                        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl font-bold mb-6">The 7Steps to Total Wellness</h2>
                                <p className="text-lg text-white/80 mb-8 leading-relaxed">
                                    Nutrition is just one step. Combine your weight loss journey with our Body Contouring Massages at the Spa or our Skin Tightening Laser Treatments for the ultimate makeover.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <Link href="/services">
                                        <Button className="rounded-full px-8 py-6 bg-white text-[#43334C] hover:bg-gray-100 font-bold">
                                            View Spa Packages
                                        </Button>
                                    </Link>
                                    <Link href="/laser">
                                        <Button variant="outline" className="rounded-full px-8 py-6 border-white text-white hover:bg-white/10">
                                            Laser Skin Tightening
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                            <div className="hidden md:block">
                                {/* Maybe a graphic showing simple circles connecting Nutrition -> Spa -> Laser */}
                                <div className="flex gap-4 justify-center items-center opacity-80">
                                    <div className="w-32 h-32 rounded-full border-2 border-white/30 flex items-center justify-center text-center p-4">
                                        Nutrition
                                    </div>
                                    <ArrowRight className="text-white/50" />
                                    <div className="w-32 h-32 rounded-full border-2 border-[#E83C91] bg-[#E83C91]/10 flex items-center justify-center text-center p-4 font-bold shadow-[0_0_20px_#E83C91]">
                                        Total Wellness
                                    </div>
                                    <ArrowRight className="text-white/50" />
                                    <div className="w-32 h-32 rounded-full border-2 border-white/30 flex items-center justify-center text-center p-4">
                                        Lifestyle
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}
