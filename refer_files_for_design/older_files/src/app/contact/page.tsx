import { Button } from "@/components/ui/button"
import { MapPin, Phone, Clock, Mail } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-20">
            {/* Section 1: CTA Header */}
            <section className="py-20 bg-[#fcf1f7] text-center">
                <div className="container-custom">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#5d183a] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        Ready to take the First Step?
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                        Your journey to a better you is just one click (or call) away.
                    </p>
                    <a href="tel:+917009129610">
                        <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-[#E83C91] hover:bg-[#d63384] text-white shadow-lg hover:-translate-y-1 transition-all animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                            <Phone className="mr-2 h-5 w-5" />
                            Call Us Now
                        </Button>
                    </a>
                </div>
            </section>

            {/* Section 2: Contact Info */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Visit Us */}
                        <div className="flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="w-16 h-16 rounded-full bg-[#FF8FB7]/10 flex items-center justify-center text-[#E83C91] mb-6 group-hover:scale-110 transition-transform">
                                <MapPin size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-[#5d183a] mb-3">Visit Us</h3>
                            <p className="text-muted-foreground">
                                Near Chopra Hospital,<br />
                                Near DAV College Road,<br />
                                Dasuya, Punjab
                            </p>
                        </div>

                        {/* Call Us */}
                        <div className="flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="w-16 h-16 rounded-full bg-[#FF8FB7]/10 flex items-center justify-center text-[#E83C91] mb-6 group-hover:scale-110 transition-transform">
                                <Phone size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-[#5d183a] mb-3">Call Us</h3>
                            <p className="text-muted-foreground mb-2">
                                <a href="tel:+917009129610" className="hover:text-[#E83C91] transition-colors">
                                    +91 7009129610
                                </a>
                            </p>
                            <p className="text-muted-foreground text-sm">
                                <a href="mailto:jaspalkb73@gmail.com" className="hover:text-[#E83C91] transition-colors">
                                    jaspalkb73@gmail.com
                                </a>
                            </p>
                        </div>

                        {/* Opening Hours */}
                        <div className="flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="w-16 h-16 rounded-full bg-[#FF8FB7]/10 flex items-center justify-center text-[#E83C91] mb-6 group-hover:scale-110 transition-transform">
                                <Clock size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-[#5d183a] mb-3">Opening Hours</h3>
                            <p className="text-muted-foreground font-medium mb-1">Open 7 Days a Week</p>
                            <p className="text-muted-foreground">10:00 AM - 8:00 PM</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 3: Map */}
            <section className="h-[500px] w-full bg-neutral-100 relative mb-12">
                <iframe
                    src="https://maps.google.com/maps?q=7+Steps+Salon+Dasuya&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>

                {/* Fallback/Overlay if map doesn't load or for style */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-lg pointer-events-none">
                    <p className="text-sm font-medium text-[#5d183a] flex items-center gap-2">
                        <MapPin size={16} className="text-[#E83C91]" />
                        Dasuya, Punjab
                    </p>
                </div>
            </section>
        </div>
    )
}
