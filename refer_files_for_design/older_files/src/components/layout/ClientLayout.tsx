"use client"

import { usePathname } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { LogOut } from "lucide-react"

export function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const isAdmin = pathname?.startsWith('/admin')

    if (isAdmin) {
        return (
            <>
                {children}
                <div className="fixed bottom-6 right-6 z-50">
                    <Link href="/">
                        <Button variant="destructive" size="lg" className="shadow-2xl gap-2 rounded-full font-bold hover:scale-105 transition-transform">
                            <LogOut size={20} />
                            Exit Admin
                        </Button>
                    </Link>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-16">
                {children}
            </main>
            <Footer />
        </>
    )
}
