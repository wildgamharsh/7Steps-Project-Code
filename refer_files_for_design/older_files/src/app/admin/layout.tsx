import { AdminSidebar } from "@/components/admin/AdminSidebar"
import { isAdmin } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const isUserAdmin = await isAdmin()

    if (!isUserAdmin) {
        redirect('/')
    }

    return (
        <div className="min-h-screen bg-[#f5f5f9]">
            <AdminSidebar />
            <main className="pl-64 min-h-screen">
                {children}
            </main>
        </div>
    )
}
