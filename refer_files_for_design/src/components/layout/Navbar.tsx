'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { UserButton, SignInButton, SignUpButton, useUser } from '@clerk/nextjs'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { useCart } from "@/context/CartContext"
import { SearchServices } from "@/components/ui/SearchServices"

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

    const [isOpen, setIsOpen] = useState(false)
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    if (!isMounted) {
        return (
            <nav className={`fixed w-full z-50 transition-all duration-300 bg-white shadow-md py-2`}>
                <div className="container-custom">
                    <div className="flex justify-between items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="relative h-16 w-48">
                                <img
                                    src="/assets/image/logos/logo-horizontol.png"
                                    alt="7Steps Logo"
                                    className="object-contain w-full h-full"
                                />
                            </div>
                        </Link>
                        {/* Mobile Menu Placeholder */}
                        <div className="md:hidden">
                            <Button variant="ghost" size="icon" className="text-foreground">
                                <Menu size={24} />
                            </Button>
                        </div>
                    </div>
                    {/* Center Nav Links - Rendered on server too */}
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

                    {/* Right Side Actions - Rendered on server too */}
                    <div className="hidden md:flex items-center gap-4">
                        {/* We can safely render the SignedIn/SignedOut structure if we want, 
                            but Clerk's hooks (isSignedIn) might return undefined on server? 
                            Clerk usually handles SSR fine. 
                            Let's just render the 'Sign In' button as a safe default or nothing if we want to be safe. 
                            Actually, simpler: just render the container and let hydration fill it if sensitive.
                            BUT to avoid layout shift, better to render a skeleton or simple buttons.
                        */}
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" className="text-foreground">Sign In</Button>
                            <Button className="bg-[#8b2457] text-white rounded-full px-6">Sign Up</Button>
                        </div>
                    </div>
                </div>
            </nav>
        )
    }

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 bg-white shadow-md py-2`}>
            <div className="container-custom">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative h-16 w-48">
                            <img
                                src="/assets/image/logos/logo-horizontol.png"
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
                        <SearchServices />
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
                        <Sheet open={isOpen} onOpenChange={setIsOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-foreground">
                                    <Menu size={24} />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="top" className="w-full h-[100dvh] bg-white p-0 border-none">
                                <SheetTitle className="hidden">Mobile Navigation Menu</SheetTitle>
                                <div className="flex flex-col items-center justify-center h-full w-full gap-8">
                                    <Link onClick={() => setIsOpen(false)} href="/" className="text-2xl font-semibold text-foreground hover:text-[#8b2457] transition-colors">Home</Link>
                                    <Link onClick={() => setIsOpen(false)} href="/services" className="text-2xl font-semibold text-foreground hover:text-[#8b2457] transition-colors">Services</Link>
                                    <Link onClick={() => setIsOpen(false)} href="/laser" className="text-2xl font-semibold text-foreground hover:text-[#8b2457] transition-colors">Laser Clinic</Link>
                                    <Link onClick={() => setIsOpen(false)} href="/nutrition" className="text-2xl font-semibold text-foreground hover:text-[#8b2457] transition-colors">Nutrition</Link>
                                    <Link onClick={() => setIsOpen(false)} href="/about" className="text-2xl font-semibold text-foreground hover:text-[#8b2457] transition-colors">About</Link>
                                    <Link onClick={() => setIsOpen(false)} href="/contact" className="text-2xl font-semibold text-foreground hover:text-[#8b2457] transition-colors">Contact</Link>

                                    <div className="w-16 h-1 bg-[#8b2457]/20 rounded-full my-4" />

                                    {isSignedIn ? (
                                        <div className="flex flex-col items-center gap-6">
                                            <Link onClick={() => setIsOpen(false)} href="/checkout" className="text-xl font-medium flex items-center gap-2 text-[#8b2457]">
                                                <ShoppingBag size={24} />
                                                Cart ({cartCount})
                                            </Link>
                                            <Link onClick={() => setIsOpen(false)} href="/dashboard" className="text-xl font-medium hover:text-[#8b2457]">Dashboard</Link>
                                            <div className="flex items-center gap-2">
                                                <UserButton afterSignOutUrl="/" />
                                                <span className="text-lg text-neutral-500">My Account</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-4 w-full max-w-xs">
                                            <SignInButton mode="modal">
                                                <Button variant="outline" className="w-full text-lg py-6 rounded-full hover:text-[#8b2457] hover:border-[#8b2457]">Sign In</Button>
                                            </SignInButton>
                                            <SignUpButton mode="modal">
                                                <Button className="w-full text-lg py-6 bg-[#8b2457] hover:bg-[#701d46] text-white shadow-lg rounded-full">Sign Up</Button>
                                            </SignUpButton>
                                        </div>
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
