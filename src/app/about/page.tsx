import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Heart, Zap, Award, Calendar } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative py-24 bg-[#fcf1f7] overflow-hidden">
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <span className="inline-block px-4 py-1 bg-[#FF8FB7] text-white rounded-full text-sm font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            Our Story
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-[#5d183a] mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                            Your Journey to Confident, Complete Wellness
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                            Ever felt like you needed a single, trusted space where you could step in for a stunning hair transformation and leave with a clear plan for your inner health? That’s the magic of 7Steps Salon Spa & Wellness.
                        </p>
                    </div>
                </div>
                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-[#FF8FB7]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E83C91]/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
            </section>

            {/* The Seed of a Dream */}
            <section className="py-24 bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-16 items-start">
                        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl order-2 md:order-1">
                            <img
                                src="/assets/image/salon.jpg"
                                alt="7Steps Salon Interior"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8">
                                <p className="text-white font-medium">Est. 2014</p>
                            </div>
                        </div>
                        <div className="order-1 md:order-2 pt-8 md:pt-12">
                            <h2 className="text-4xl md:text-5xl font-bold text-[#5d183a] mb-8">The Seed of a Dream</h2>
                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                Every great story starts with a spark, and ours began with the vision and passion of one remarkable woman: <strong>Baljinder Kaur Jaspal (BK Jaspal)</strong>.
                            </p>
                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                BK Jaspal is more than just a founder; she’s a seasoned cosmetologist who has always believed in the transformative power of beauty. Back in 2014, she launched her small, cozy salon—a space built on exceptional care and local trust. But BK knew her clients deserved more than just a quick cut and color; they deserved a comprehensive approach to their confidence.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline / Expansion */}
            <section className="py-24 bg-[#17060e] text-white relative overflow-hidden">
                <div className="container-custom relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#FF8FB7]">Taking the Leap</h2>
                        <p className="text-white/80 max-w-2xl mx-auto">Expansion, Innovation, and a commitment to your complete wellness.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-[#E83C91]/0 via-[#E83C91] to-[#E83C91]/0"></div>

                        {/* 2014 */}
                        <div className="relative pt-12 text-center group">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#E83C91] border-4 border-[#17060e] z-10 group-hover:scale-125 transition-transform"></div>
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                <Calendar className="w-8 h-8 text-[#FF8FB7] mx-auto mb-4" />
                                <h3 className="text-2xl font-bold mb-2">2014</h3>
                                <p className="text-white/70">The journey began with a cozy salon built on trust and exceptional care.</p>
                            </div>
                        </div>

                        {/* 2017 */}
                        <div className="relative pt-12 text-center group">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#E83C91] border-4 border-[#17060e] z-10 group-hover:scale-125 transition-transform"></div>
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                <Zap className="w-8 h-8 text-[#FF8FB7] mx-auto mb-4" />
                                <h3 className="text-2xl font-bold mb-2">2017</h3>
                                <p className="text-white/70">Expanded to a larger property, launched the Laser Clinic, and opened the Gym.</p>
                            </div>
                        </div>

                        {/* 2020 */}
                        <div className="relative pt-12 text-center group">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#E83C91] border-4 border-[#17060e] z-10 group-hover:scale-125 transition-transform"></div>
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                <Heart className="w-8 h-8 text-[#FF8FB7] mx-auto mb-4" />
                                <h3 className="text-2xl font-bold mb-2">2020</h3>
                                <p className="text-white/70">Launched the Health & Nutrition Club to build immunity and wellness from within.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Holistic Connection */}
            <section className="py-24 bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#5d183a] mb-8">Mind, Body, and Spirit</h2>
                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                As our beauty and clinical services flourished, BK Jaspal realized that true radiance comes from within. You can have the perfect hairstyle, but if you don't feel energized and strong, the look is incomplete.
                            </p>
                            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                                Then came a moment of profound global reflection: the COVID-19 pandemic. It taught everyone the undeniable importance of health and immunity. Responding to this critical need, we officially launched our <strong>Health and Nutrition Club</strong> in 2020. This wasn't a trend for us; it was a crucial addition, allowing us to coach our community on sustainable eating, powerful nutrition, and lasting fitness—the true foundation of beauty.
                            </p>
                        </div>
                        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="/assets/image/Mom-exercising.png"
                                alt="Health and Nutrition"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Why 7Steps */}
            <section className="py-24 bg-[#fcf1f7]">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#5d183a] mb-6">Why 7Steps is Your Ultimate Beauty Ally</h2>
                        <p className="text-lg text-muted-foreground">
                            We fuse decades of cosmetology expertise with the precision of a modern laser clinic and the empowering motivation of a dedicated wellness club.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-[#E83C91]">
                            <h3 className="text-xl font-bold text-[#5d183a] mb-4">Salon & Spa</h3>
                            <p className="text-muted-foreground">
                                Get that world-class color, style, or relaxing treatment that makes you feel unstoppable.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-[#FF8FB7]">
                            <h3 className="text-xl font-bold text-[#5d183a] mb-4">Laser Clinic</h3>
                            <p className="text-muted-foreground">
                                Say goodbye to time-consuming routines with advanced, safe, and permanent solutions.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-[#E83C91]">
                            <h3 className="text-xl font-bold text-[#5d183a] mb-4">Health & Nutrition</h3>
                            <p className="text-muted-foreground">
                                Partner with our experts to build strength, manage weight, and boost your energy from the inside out.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 bg-white text-center">
                <div className="container-custom">
                    <div className="max-w-3xl mx-auto bg-[#17060e] rounded-3xl p-12 text-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to start your journey?</h2>
                            <p className="text-xl text-white/80 mb-8">
                                We are confident in our results, casual in our approach, and absolutely dedicated to inviting you into a life of complete wellness.
                            </p>
                            <Link href="/contact">
                                <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-[#E83C91] hover:bg-[#d63384] text-white border-none shadow-lg hover:-translate-y-1 transition-all">
                                    Contact Us Today
                                </Button>
                            </Link>
                        </div>
                        {/* Decorative circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF8FB7]/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E83C91]/10 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>
                    </div>
                </div>
            </section>
        </div>
    )
}
