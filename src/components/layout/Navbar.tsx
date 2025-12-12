'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { UserButton, SignInButton, SignUpButton, useUser } from '@clerk/nextjs'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/context/CartContext"

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const { isSignedIn, user } = useUser()
    const { cartCount } = useCart()

    // Simple client-side check for admin email
    // Note: This is just for UI convenience. Real protection is on the server.
    // We can't access process.env.ADMIN_EMAIL directly in client component easily without NEXT_PUBLIC_ prefix
    // But we can check if the user has the 'admin' metadata if we synced it to Clerk, 
    // OR we can just rely on the server redirect we just added.
    // For now, let's keep it simple: Link to /dashboard, and let the server redirect if they are admin.
    // Actually, let's try to be smarter.

    const isAdmin = user?.publicMetadata?.role === 'admin' ||
        (user?.emailAddresses[0]?.emailAddress &&
            user.emailAddresses[0].emailAddress.toLowerCase() === 'harsh@example.com') // Hardcoding for UI only is brittle.

    // Better approach: Just link to /dashboard. The server redirect in /dashboard/page.tsx will handle it.
    // But the user asked for "login directly into the admin dashboard".
    // If they click "Dashboard", they go to /dashboard -> /admin. That works.
    // The issue is likely the initial login redirect.

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 bg-white shadow-md py-2`}>
            <div className="container-custom">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative h-16 w-48">
                            <img
                                src="/assets/image/logo-horizontol.png"
                                alt="7Steps Logo"
                                className="object-contain w-full h-full"
                            />
                        </div>
                    </Link>

                    {/* Center Nav Links */}
                    <div className="hidden md:flex items-center space-x-8 absolute left-1/2 -translate-x-1/2">
                        {['Home', 'Services', 'Laser', 'Nutrition', 'About', 'Contact'].map((item) => (
                            <Link
                                key={item}
                                href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                className={`text-sm font-medium hover:text-[#8b2457] transition-colors text-foreground relative after:content-[''] after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-[2px] after:bg-[#8b2457] after:transition-all hover:after:w-full`}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>

                    {/* Right Side Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        {isSignedIn ? (
                            <div className="flex items-center gap-4">
                                <Link href="/checkout">
                                    <Button variant="ghost" size="icon" className="relative text-foreground hover:text-[#8b2457] transition-colors">
                                        <ShoppingBag size={24} />
                                        {cartCount > 0 && (
                                            <span className="absolute -top-1 -right-1 bg-[#8b2457] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                                {cartCount}
                                            </span>
                                        )}
                                    </Button>
                                </Link>
                                <Link href="/dashboard">
                                    <Button variant="outline" size="sm" className="rounded-full border-[#8b2457] text-[#8b2457] hover:bg-[#8b2457] hover:text-white transition-all">
                                        Dashboard
                                    </Button>
                                </Link>
                                <UserButton afterSignOutUrl="/" />
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <SignInButton mode="modal">
                                    <Button variant="ghost" className="text-foreground hover:text-[#8b2457] hover:bg-neutral-50">
                                        Sign In
                                    </Button>
                                </SignInButton>
                                <SignUpButton mode="modal">
                                    <Button className="bg-[#8b2457] hover:bg-[#701d46] text-white border-none rounded-full px-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                                        Sign Up
                                    </Button>
                                </SignUpButton>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu */}
                    <div className="md:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-foreground">
                                    <Menu size={24} />
                                </Button>
                            </SheetTrigger>
                            <SheetContent>
                                <div className="flex flex-col gap-6 mt-8">
                                    <Link href="/" className="text-lg font-medium hover:text-[#8b2457] transition-colors">Home</Link>
                                    <Link href="/services" className="text-lg font-medium hover:text-[#8b2457] transition-colors">Services</Link>
                                    <Link href="/laser" className="text-lg font-medium hover:text-[#8b2457] transition-colors">Laser Clinic</Link>
                                    <Link href="/nutrition" className="text-lg font-medium hover:text-[#8b2457] transition-colors">Nutrition</Link>
                                    <Link href="/about" className="text-lg font-medium hover:text-[#8b2457] transition-colors">About</Link>
                                    <Link href="/contact" className="text-lg font-medium hover:text-[#8b2457] transition-colors">Contact</Link>
                                    <div className="h-px bg-neutral-100 my-2" />
                                    {isSignedIn ? (
                                        <>
                                            <Link href="/checkout" className="text-lg font-medium flex items-center gap-2 text-[#8b2457]">
                                                <ShoppingBag size={20} />
                                                Cart ({cartCount})
                                            </Link>
                                            <Link href="/dashboard" className="text-lg font-medium hover:text-[#8b2457]">Dashboard</Link>
                                            <div className="flex items-center gap-2">
                                                <UserButton afterSignOutUrl="/" />
                                                <span className="text-sm text-neutral-500">My Account</span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <SignInButton mode="modal">
                                                <Button variant="outline" className="w-full hover:text-[#8b2457] hover:border-[#8b2457]">Sign In</Button>
                                            </SignInButton>
                                            <SignUpButton mode="modal">
                                                <Button className="w-full bg-[#8b2457] hover:bg-[#701d46] text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">Sign Up</Button>
                                            </SignUpButton>
                                        </>
                                    )}
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </nav>
    )
}
