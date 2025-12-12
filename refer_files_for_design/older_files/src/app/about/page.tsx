import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Heart, Zap, Award, Calendar, Target, Compass, Users, Shield, Sparkles, TrendingUp } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section - Clean & Impactful */}
            <section className="relative py-32 bg-gradient-to-br from-[#fcf1f7] to-[#fff5f9] overflow-hidden">
                <div className="container-custom relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-block px-6 py-2 bg-[#d62c7d] text-white rounded-full text-sm font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            About 7Steps
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-[#43334c] mb-8 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                            Where Beauty Meets <span className="text-[#e83c91]">Wellness</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                            Transforming lives through comprehensive beauty, advanced clinical care, and holistic wellness—all under one roof in Dasuya.
                        </p>
                    </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#d62c7d]/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#e83c91]/5 rounded-full blur-3xl"></div>
            </section>

            {/* Vision, Mission, Values - Three Cards */}
            <section className="py-24 bg-[#fff5f9]">
                <div className="container-custom">
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Vision */}
                        <div className="group relative bg-gradient-to-br from-[#fcf1f7] to-white p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#fff5f9]">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d62c7d]/5 rounded-full blur-2xl group-hover:bg-[#d62c7d]/10 transition-all"></div>
                            <div className="relative">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#d62c7d] to-[#e83c91] flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                                    <Target size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-[#43334c] mb-4">Our Vision</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    To be the most trusted destination for complete beauty and wellness transformation, setting new standards in personalized care and clinical excellence.
                                </p>
                            </div>
                        </div>

                        {/* Mission */}
                        <div className="group relative bg-gradient-to-br from-[#fcf1f7] to-white p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#fff5f9] md:-translate-y-4">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#e83c91]/5 rounded-full blur-2xl group-hover:bg-[#e83c91]/10 transition-all"></div>
                            <div className="relative">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#e83c91] to-[#d62c7d] flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                                    <Compass size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-[#43334c] mb-4">Our Mission</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    To empower every individual with confidence through expert beauty services, advanced laser treatments, and science-backed nutrition guidance.
                                </p>
                            </div>
                        </div>

                        {/* Values */}
                        <div className="group relative bg-gradient-to-br from-[#fcf1f7] to-white p-10 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#fff5f9]">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d62c7d]/5 rounded-full blur-2xl group-hover:bg-[#d62c7d]/10 transition-all"></div>
                            <div className="relative">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#d62c7d] to-[#e83c91] flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                                    <Heart size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-[#43334c] mb-4">Our Values</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    Excellence, integrity, and genuine care in every service. We believe true beauty radiates from within, nurtured by health and confidence.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story - Founder & Journey */}
            <section className="py-24 bg-white">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-block px-6 py-2 bg-[#fcf1f7] text-[#d62c7d] rounded-full text-sm font-bold mb-6">
                                Our Story
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-[#43334c] mb-8 leading-tight">
                                Built on Passion, <br />Driven by <span className="text-[#e83c91]">Excellence</span>
                            </h2>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    In 2014, <strong className="text-[#43334c]">Baljinder Kaur Jaspal (BK Jaspal)</strong>, a seasoned cosmetologist with an unwavering belief in the transformative power of beauty, opened a small salon in Dasuya. It wasn't just about haircuts and styling—it was about building confidence and trust.
                                </p>
                                <p>
                                    BK knew her clients deserved more than surface-level treatments. They deserved a comprehensive approach that addressed both outer beauty and inner wellness. This vision led to the birth of <strong className="text-[#43334c]">7Steps Salon Spa & Wellness</strong>.
                                </p>
                                <p>
                                    What started as a cozy salon has evolved into Dasuya's premier destination for beauty, clinical skincare, and holistic health—all because one woman dared to dream bigger.
                                </p>
                            </div>
                        </div>

                        <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl group">
                            <img
                                src="/assets/image/salon-interior-2.jpg"
                                alt="7Steps Salon Interior"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#43334c]/60 via-transparent to-transparent"></div>
                            <div className="absolute bottom-8 left-8 right-8 text-white">
                                <div className="flex items-center gap-3 mb-3">
                                    <Award className="w-8 h-8 text-[#d62c7d]" />
                                    <span className="text-2xl font-bold">Est. 2014</span>
                                </div>
                                <p className="text-white/90">A decade of transforming lives</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Journey Timeline - Refined */}
            <section className="py-24 bg-[#fff5f9] relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM0MzMzNGMiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-100"></div>
                <div className="container-custom relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[#43334c] mb-4">Our Journey of <span className="text-[#d62c7d]">Growth</span></h2>
                        <p className="text-muted-foreground text-xl max-w-2xl mx-auto">From a single salon to a complete wellness destination</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 relative">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#e83c91] to-transparent"></div>

                        {/* 2014 */}
                        <div className="relative text-center group">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#e83c91] border-4 border-white z-10 group-hover:scale-125 transition-transform shadow-lg shadow-[#e83c91]/50"></div>
                            <div className="pt-16 bg-white p-8 rounded-2xl border border-[#fee6f0] hover:border-[#d62c7d] hover:shadow-xl transition-all">
                                <Calendar className="w-12 h-12 text-[#d62c7d] mx-auto mb-4" />
                                <h3 className="text-3xl font-bold text-[#43334c] mb-3">2014</h3>
                                <p className="text-muted-foreground leading-relaxed">The journey began with a cozy salon built on trust and exceptional care</p>
                            </div>
                        </div>

                        {/* 2017 */}
                        <div className="relative text-center group">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#e83c91] border-4 border-white z-10 group-hover:scale-125 transition-transform shadow-lg shadow-[#e83c91]/50"></div>
                            <div className="pt-16 bg-white p-8 rounded-2xl border border-[#fee6f0] hover:border-[#d62c7d] hover:shadow-xl transition-all">
                                <Zap className="w-12 h-12 text-[#d62c7d] mx-auto mb-4" />
                                <h3 className="text-3xl font-bold text-[#43334c] mb-3">2017</h3>
                                <p className="text-muted-foreground leading-relaxed">Expanded to a larger property, launched Dasuya's first Laser Clinic</p>
                            </div>
                        </div>

                        {/* 2020 */}
                        <div className="relative text-center group">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#e83c91] border-4 border-white z-10 group-hover:scale-125 transition-transform shadow-lg shadow-[#e83c91]/50"></div>
                            <div className="pt-16 bg-white p-8 rounded-2xl border border-[#fee6f0] hover:border-[#d62c7d] hover:shadow-xl transition-all">
                                <Heart className="w-12 h-12 text-[#d62c7d] mx-auto mb-4" />
                                <h3 className="text-3xl font-bold text-[#43334c] mb-3">2020</h3>
                                <p className="text-muted-foreground leading-relaxed">Launched Health & Nutrition Club to build immunity and wellness from within</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose 7Steps - Simplified */}
            <section className="py-24 bg-[#fcf1f7]">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[#43334c] mb-6">
                            Why Choose <span className="text-[#e83c91]">7Steps</span>?
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            We're not just a salon—we're your complete wellness partner
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: Users,
                                title: "Expert Team",
                                desc: "Certified professionals with years of specialized training"
                            },
                            {
                                icon: Shield,
                                title: "FDA-Approved",
                                desc: "Only globally certified, safe technology and products"
                            },
                            {
                                icon: Sparkles,
                                title: "Comprehensive Care",
                                desc: "Beauty, clinical treatments, and wellness under one roof"
                            },
                            {
                                icon: TrendingUp,
                                title: "Proven Results",
                                desc: "Thousands of satisfied clients and transformations"
                            }
                        ].map((item, i) => (
                            <div key={i} className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-[#d62c7d]">
                                <item.icon className="w-12 h-12 text-[#d62c7d] mb-4 group-hover:scale-110 transition-transform" />
                                <h3 className="text-xl font-bold text-[#43334c] mb-3">{item.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Expertise & Credentials - Radiant Trust Design */}
            <section className="py-24 bg-[#fff5f9] relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/assets/pattern.png')] opacity-[0.03]"></div>

                {/* Decorative gradients */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d62c7d]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#e83c91]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                <div className="container-custom relative z-10">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-[#43334c] mb-6">
                                Trusted <span className="text-[#e83c91]">Expertise</span>
                            </h2>
                            <p className="text-xl text-muted-foreground">
                                Backed by certifications, experience, and a commitment to excellence
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    value: "10+",
                                    label: "Years of Excellence",
                                    desc: "Serving Dasuya since 2014 with unwavering dedication.",
                                    icon: Calendar
                                },
                                {
                                    value: "500+",
                                    label: "Laser Treatments",
                                    desc: "Safe, effective procedures performed by certified experts.",
                                    icon: Sparkles
                                },
                                {
                                    value: "100%",
                                    label: "Client Satisfaction",
                                    desc: "Consistently rated 5-stars by our happy community.",
                                    icon: Heart
                                }
                            ].map((stat, index) => (
                                <div
                                    key={index}
                                    className={`relative group bg-white p-12 rounded-[2.5rem] border border-[#fee6f0] hover:border-[#d62c7d] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${index === 1 ? 'md:-translate-y-8' : ''}`}
                                >
                                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-100 transition-opacity duration-300">
                                        <stat.icon size={64} className="text-[#d62c7d]" />
                                    </div>

                                    <div className="relative z-10 pt-12">
                                        <div className="text-4xl md:text-5xl font-bold text-[#43334c] mb-3 tracking-tight group-hover:scale-105 transition-transform origin-left">
                                            {stat.value}
                                        </div>
                                        <h3 className="text-2xl font-bold text-[#e83c91] mb-3">{stat.label}</h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {stat.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section - Streamlined */}
            <section className="py-24 bg-[#fff5f9] text-[#43334c] relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM0MzMzNGMiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-100"></div>
                <div className="container-custom relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Begin Your Transformation?</h2>
                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                        Join thousands who have discovered confidence, beauty, and wellness at 7Steps
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link href="/contact">
                            <Button size="lg" className="rounded-full px-10 py-7 text-lg bg-[#d62c7d] hover:bg-[#c0266f] text-white shadow-xl hover:-translate-y-1 transition-all">
                                Get in Touch
                            </Button>
                        </Link>
                        <Link href="/services">
                            <Button size="lg" variant="outline" className="rounded-full px-10 py-7 text-lg bg-transparent text-[#43334c] border-2 border-[#43334c] hover:bg-[#43334c] hover:text-white transition-all">
                                Explore Services
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
