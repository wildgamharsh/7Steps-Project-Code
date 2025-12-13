'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Calendar, FileText, Settings, LogOut, Users, IndianRupee, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SignOutButton } from '@clerk/nextjs'
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

const sidebarLinks = [
    { href: '/admin', label: 'Overview', icon: LayoutDashboard },
    { href: '/admin/appointments', label: 'Appointments', icon: Calendar },
    { href: '/admin/services', label: 'Services', icon: FileText },
    { href: '/admin/customers', label: 'Customers', icon: Users },
    { href: '/admin/payments', label: 'Payments', icon: IndianRupee },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
]

export function AdminSidebar() {
    const pathname = usePathname()

    return (
        <aside className="w-64 bg-white min-h-screen fixed left-0 top-0 flex flex-col shadow-[0_0_15px_0_rgba(34,41,47,0.05)] z-50">
            <div className="h-16 flex items-center px-6">
                <Link href="/admin" className="w-full flex items-center justify-start">
                    <img src="/assets/image/admin_dark.png" alt="7Steps Admin" className="h-10 w-auto object-contain max-w-full" />
                </Link>
            </div>

            <div className="px-4 py-2">
                <div className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider mb-2 px-4 mt-2">Dashboard</div>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {sidebarLinks.map((link) => {
                    const Icon = link.icon
                    const isActive = pathname === link.href

                    return (
                        <Link key={link.href} href={link.href}>
                            <Button
                                variant="ghost"
                                className={cn(
                                    "w-full justify-start gap-3 h-11 text-[15px] font-medium rounded-lg mb-1 transition-all",
                                    isActive
                                        ? "bg-[#E83C91]/10 text-[#E83C91] hover:bg-[#E83C91]/20 shadow-none"
                                        : "text-[#566a7f] hover:bg-[rgba(67,89,113,0.04)] hover:text-[#566a7f]"
                                )}
                            >
                                <Icon size={20} />
                                {link.label}
                            </Button>
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 mt-auto">


                <Link href="/">
                    <Button variant="ghost" className="w-full justify-start gap-3 h-10 text-[#566a7f] hover:bg-pink-50 hover:text-[#E83C91] mb-1">
                        <Globe size={18} />
                        Back to Website
                    </Button>
                </Link>
                <Separator className="my-2 bg-neutral-100" />
                <SignOutButton>
                    <Button variant="ghost" className="w-full justify-start gap-3 h-10 text-[#566a7f] hover:bg-red-50 hover:text-red-500">
                        <LogOut size={18} />
                        Sign Out
                    </Button>
                </SignOutButton>
            </div>
        </aside>
    )
}
