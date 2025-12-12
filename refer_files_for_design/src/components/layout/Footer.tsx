import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin, Clock } from 'lucide-react'

export function Footer() {
    return (
        <footer className="bg-[#fad8e9] text-[#2e0c1d] pt-16 pb-8" id="contact">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Column 1: Logo & About */}
                    <div>
                        <div className="w-48 mb-6">
                            <img
                                src="/assets/image/logos/pink logo.png"
                                alt="7Steps Footer Logo"
                                className="w-full h-auto object-contain"
                            />
                        </div>


                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                                <Link key={i} href="#" className="w-10 h-10 rounded-full bg-[#17060e] flex items-center justify-center text-[#fad8e9] hover:bg-[#2e0c1d] hover:-translate-y-1 transition-all duration-300">
                                    <Icon size={18} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-xl font-semibold text-[#17060e] mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {[
                                { name: 'Home', href: '/' },
                                { name: 'Laser Clinic', href: '/laser' },
                                { name: 'Health & Nutrition', href: '/nutrition' },
                                { name: 'Services', href: '/services' },
                                { name: 'FAQ', href: '/#faq' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-[#2e0c1d]/80 hover:text-[#17060e] hover:pl-2 transition-all duration-300 block"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h4 className="text-xl font-semibold text-[#17060e] mb-6">Services</h4>
                        <ul className="space-y-3">
                            {[
                                { name: 'Hair Styling', href: '/services#hair' },
                                { name: 'Makeup', href: '/services#makeup' },
                                { name: 'Laser Hair Removal', href: '/laser' },
                                { name: 'Skin Treatments', href: '/services#skin' },
                                { name: 'Nutrition Plans', href: '/nutrition' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-[#2e0c1d]/80 hover:text-[#17060e] hover:pl-2 transition-all duration-300 block"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h4 className="text-xl font-semibold text-[#17060e] mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-[#2e0c1d]/80">
                                <Phone size={20} className="text-[#17060e] shrink-0 mt-1" />
                                <span>+91 7009129610</span>
                            </li>
                            <li className="flex items-start gap-3 text-[#2e0c1d]/80">
                                <Mail size={20} className="text-[#17060e] shrink-0 mt-1" />
                                <span>jaspalkb73@gmail.com</span>
                            </li>
                            <li className="flex items-start gap-3 text-[#2e0c1d]/80">
                                <MapPin size={20} className="text-[#17060e] shrink-0 mt-1" />
                                <span>Near Chopra Hospital, Near DAV College Road, Dasuya</span>
                            </li>
                            <li className="flex items-start gap-3 text-[#2e0c1d]/80">
                                <Clock size={20} className="text-[#17060e] shrink-0 mt-1" />
                                <span>Mon-Sun: 10 AM - 8 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-[#2e0c1d]/10 pt-8 text-center text-[#2e0c1d]/60 text-sm space-y-4">
                    <p className="font-semibold">Copyright &copy; 7Steps Salon Spa & Wellness. All rights reserved.</p>
                    <p>
                        All content, including text, graphics, logos, icons, images, service descriptions, and digital materials featured on this website is the exclusive property of 7Steps Salon Spa & Wellness unless otherwise stated.
                        Unauthorized reproduction, distribution, modification, or use of any content for commercial or non-commercial purposes is strictly prohibited without prior written consent from 7Steps Salon Spa & Wellness.
                    </p>
                </div>
            </div>
        </footer>
    )
}
