import React from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { Check, MapPin, ShieldCheck, Award, TrendingUp, Sparkles, AlertCircle } from 'lucide-react'
import { getAllServices } from '@/actions/catalogue'
import { LaserServiceSection } from '@/components/services/LaserServiceSection'

// Helper to serialize service data
function serializeService(service: any) {
    return {
        ...service,
        price: Number(service.price),
        createdAt: service.createdAt instanceof Date ? service.createdAt.toISOString() : service.createdAt,
        updatedAt: service.updatedAt instanceof Date ? service.updatedAt.toISOString() : service.updatedAt,
    }
}

export default async function LaserPage() {
    const { data: subcategories } = await getAllServices()

    // Laser Data
    const laserRaw = subcategories?.find(s => s.name === 'Sapphire Laser')
    const laserSubcategory = laserRaw ? { ...laserRaw, services: laserRaw.services.map(serializeService) } : null

    return (
        <div className="flex flex-col min-h-screen">

            {/* 1. Hero Section */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-black">
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/assets/image/services/laser5.jpg')",
                        opacity: 0.7
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />

                <div className="container-custom relative z-20 text-center text-white max-w-4xl">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
                        The Future of Skincare <br /> is Now in Dasuya
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed font-light animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                        Experience Dasuya's first and only Advanced Laser Clinic. <br className="hidden md:block" />
                        Permanent hair reduction, acne solutions, and skin perfection—right here in your city.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                        <Link href="/contact">
                            <Button size="lg" className="rounded-full px-10 py-7 text-lg bg-[#d62c7d] hover:bg-[#c0266f] text-white transition-all shadow-lg hover:-translate-y-1">
                                Book a Free Consultation
                            </Button>
                        </Link>
                        <Link href="#pricing">
                            <Button size="lg" variant="outline" className="rounded-full px-10 py-7 text-lg bg-transparent text-white border-white hover:bg-white hover:text-[#43334c] transition-all">
                                View Pricing
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* 2. "First in Dasuya" Highlight (USP) */}
            <section className="py-20 bg-[#fff5f9]">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-[#e83c91] font-bold tracking-widest uppercase text-sm mb-2 block">Why Travel for Advanced Care?</span>
                        <h2 className="text-4xl font-bold text-[#43334c] mb-6">Pioneering Aesthetic Medicine in Dasuya</h2>
                        <p className="text-lg text-muted-foreground">
                            At 7Steps, we have brought world-class technology to your doorstep, bridging the gap between luxury salon pampering and clinical results.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* USP 1 */}
                        <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-[#d62c7d]">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#fcf1f7] flex items-center justify-center text-[#d62c7d]">
                                <MapPin size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-[#43334c] mb-3">First Laser Clinic in Dasuya</h3>
                            <p className="text-muted-foreground">
                                No more long commutes to Jalandhar or Ludhiana. Professional skin treatments available right here.
                            </p>
                        </div>

                        {/* USP 2 */}
                        <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-[#d62c7d] transform md:-translate-y-4">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#fcf1f7] flex items-center justify-center text-[#d62c7d]">
                                <ShieldCheck size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-[#43334c] mb-3">FDA-Approved Technology</h3>
                            <p className="text-muted-foreground">
                                We use only globally certified, safe, and scientifically proven equipment for all procedures.
                            </p>
                        </div>

                        {/* USP 3 */}
                        <div className="bg-white p-8 rounded-3xl text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-[#d62c7d]">
                            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#fcf1f7] flex items-center justify-center text-[#d62c7d]">
                                <Award size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-[#43334c] mb-3">Expert Specialists</h3>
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
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fcf1f7] text-[#d62c7d] font-bold text-sm mb-6">
                                <Sparkles size={16} />
                                <span className="uppercase tracking-wider">Most Popular Service</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#43334c] mb-6 leading-tight">
                                Silky Smooth Skin, <br /><span className="text-[#e83c91]">Permanently.</span>
                            </h2>
                            <h3 className="text-xl text-[#43334c]/80 font-medium mb-6">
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
                                    <li key={i} className="flex items-center gap-3 text-[#43334c]">
                                        <div className="w-6 h-6 rounded-full bg-[#d62c7d] flex items-center justify-center text-white shrink-0">
                                            <Check size={14} />
                                        </div>
                                        <span className="font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link href="#pricing">
                                <Button size="lg" className="rounded-full px-8 py-6 bg-[#d62c7d] text-white hover:bg-[#c0266f]">
                                    See Packages & Pricing
                                </Button>
                            </Link>
                        </div>

                        <div className="order-1 md:order-2 relative h-[600px] bg-[#fcf1f7] rounded-[40px] overflow-hidden group">
                            <div className="absolute top-8 right-8 bg-white/90 backdrop-blur px-6 py-3 rounded-2xl shadow-lg z-10">
                                <p className="text-[#43334c] font-bold text-lg">90% Reduction</p>
                                <p className="text-muted-foreground text-sm">in 6-8 sessions</p>
                            </div>
                            <img
                                src="/assets/image/services/laser-4.jpg"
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
                                src="/assets/image/services/laser-1.jpeg"
                                alt="Clear skin consultation"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#d62c7d] font-bold text-sm mb-6 shadow-sm">
                                <AlertCircle size={16} />
                                <span className="uppercase tracking-wider">Clinical Solutions</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#43334c] mb-6 leading-tight">
                                Clear Skin, <br /><span className="text-[#e83c91]">Restored Confidence.</span>
                            </h2>
                            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                                Acne is more than just a skin condition; it affects how you feel. At 7Steps Laser Clinic, we don't just treat the surface; we target the bacteria and inflammation causing the breakout.
                            </p>

                            <div className="grid gap-6 mb-10">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-[#d62c7d] transition-all">
                                    <h4 className="text-xl font-bold text-[#43334c] mb-2">Active Acne Control</h4>
                                    <p className="text-muted-foreground">Laser therapy to kill acne-causing bacteria and reduce oil production instantly.</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-transparent hover:border-[#d62c7d] transition-all">
                                    <h4 className="text-xl font-bold text-[#43334c] mb-2">Scar Reduction</h4>
                                    <p className="text-muted-foreground">Advanced resurfacing to smooth skin texture and fade old acne marks.</p>
                                </div>
                            </div>

                            <Link href="/contact">
                                <Button size="lg" className="rounded-full px-8 py-6 bg-[#d62c7d] text-white hover:bg-[#c0266f]">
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
                    <span className="text-[#e83c91] font-bold tracking-widest uppercase text-sm mb-4 block">Advanced Brightening</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#43334c] mb-8">Reveal Your True Radiance</h2>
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
                                <h4 className="text-xl font-bold text-[#43334c] mb-3">{item.title}</h4>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <Link href="/contact">
                        <Button size="lg" className="rounded-full px-10 py-7 text-lg bg-[#d62c7d] text-white hover:bg-[#c0266f] shadow-xl hover:-translate-y-1 transition-all">
                            Start Your Transformation
                        </Button>
                    </Link>
                </div>
            </section>

            {/* 6. Pricing Section (Injected) */}
            {laserSubcategory && (
                <div id="pricing">
                    <LaserServiceSection
                        subcategory={laserSubcategory}
                        categoryImage="/assets/image/services/laser-1.jpeg"
                    />
                </div>
            )}

            {/* 7. Trust & Performance Bar (Metrics) - Redesigned */}
            <section className="py-24 relative overflow-hidden bg-[#fff5f9]">
                {/* Background Patterns */}
                <div className="absolute inset-0 bg-[url('/assets/pattern.png')] opacity-5"></div>

                {/* Decorative gradients */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d62c7d]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#e83c91]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                <div className="container-custom relative z-10">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">

                        {/* Text Content */}
                        <div className="lg:w-1/3 text-center lg:text-left">
                            <span className="inline-block px-4 py-1 rounded-full bg-[#d62c7d]/20 text-[#d62c7d] text-sm font-bold tracking-widest uppercase mb-6 border border-[#d62c7d]/30">
                                Proven Excellence
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#43334c] mb-6 leading-tight">
                                Numbers That <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e83c91] to-[#d62c7d]">Speak Trust</span>
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                At 7Steps, our reputation is built on safety, results, and the happiness of our community. We don't just promise—we deliver.
                            </p>
                            <Link href="/contact">
                                <Button size="lg" className="rounded-full px-8 py-6 bg-[#d62c7d] text-white hover:bg-[#c0266f] transition-all shadow-lg hover:-translate-y-1">
                                    Join Our Success Stories
                                </Button>
                            </Link>
                        </div>

                        {/* Cards Grid */}
                        <div className="lg:w-2/3 grid md:grid-cols-3 gap-6 w-full">
                            {[
                                {
                                    value: "500+",
                                    label: "Treatments Performed",
                                    desc: "Successful laser sessions delivering confidence.",
                                    icon: TrendingUp
                                },
                                {
                                    value: "100%",
                                    label: "Safety Record",
                                    desc: "Zero incidents. Protocols strictly followed.",
                                    icon: ShieldCheck
                                },
                                {
                                    value: "5.0",
                                    label: "Client Rating",
                                    desc: "Consistently rated 5-stars by happy clients.",
                                    icon: Award
                                }
                            ].map((stat, index) => (
                                <div
                                    key={index}
                                    className={`relative group bg-white p-8 rounded-3xl border border-[#fee6f0] hover:border-[#d62c7d] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${index === 1 ? 'md:-translate-y-8' : ''}`}
                                >
                                    <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity duration-300">
                                        <stat.icon size={48} className="text-[#d62c7d]" />
                                    </div>

                                    <div className="relative z-10">
                                        <div className="text-4xl md:text-5xl font-bold text-[#43334c] mb-3 tracking-tight group-hover:scale-105 transition-transform origin-left">
                                            {stat.value}
                                        </div>
                                        <h3 className="text-xl font-bold text-[#e83c91] mb-2">{stat.label}</h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {stat.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}## Error Type
                            Build Error

                            ## Error Message
                            Error evaluating Node.js code

                            ## Build Output
                            ./src/app/globals.css
                            Error evaluating Node.js code
                            CssSyntaxError: tailwindcss: D:\DEVELOPING ZONE\Web Development\7 Steps Project\seven-steps-web\src\app\globals.css:1:1: Cannot apply unknown utility class `group/item`
                            [at Input.error (turbopack:///[project]/node_modules/postcss/lib/input.js:135:16)]
                            [at Root.error (turbopack:///[project]/node_modules/postcss/lib/node.js:146:32)]
                            [at Object.Once (D:\DEVELOPING ZONE\Web Development\7 Steps Project\seven-steps-web\node_modules\@tailwindcss\postcss\dist\index.js:10:6912)]
                            [at async LazyResult.runAsync (turbopack:///[project]/node_modules/postcss/lib/lazy-result.js:293:11)]
                            [at async transform (turbopack:///[turbopack-node]/transforms/postcss.ts:70:34)]
                            [at async run (turbopack:///[turbopack-node]/ipc/evaluate.ts:92:23)]

                            Import trace:
                            Client Component Browser:
                            ./src/app/globals.css [Client Component Browser]
                            ./src/app/layout.tsx [Server Component]

                            Next.js version: 16.0.7 (Turbopack)

                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}
