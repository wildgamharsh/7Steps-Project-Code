import { getAdminStats } from "@/actions/admin"
import { Calendar, Users, DollarSign, Activity } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
    const { data: stats } = await getAdminStats()

    const cards = [
        {
            label: "Total Revenue",
            value: `₹${stats?.totalRevenue || 0}`,
            icon: DollarSign,
            color: "text-green-600",
            bg: "bg-green-100"
        },
        {
            label: "Appointments",
            value: stats?.totalAppointments || 0,
            icon: Calendar,
            color: "text-blue-600",
            bg: "bg-blue-100"
        },
        {
            label: "Pending Requests",
            value: stats?.pendingAppointments || 0,
            icon: Activity,
            color: "text-orange-600",
            bg: "bg-orange-100"
        },
        {
            label: "Total Customers",
            value: stats?.totalCustomers || 0,
            icon: Users,
            color: "text-purple-600",
            bg: "bg-purple-100"
        }
    ]

    return (

        <div className="p-6 lg:p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-[#566a7f] mb-1">Dashboard Overview</h1>
                <p className="text-[#a1acb8]">Welcome back to standard admin.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, i) => {
                    const Icon = card.icon

                    // Map generic colors to Sneat specific
                    let iconBg = "bg-[#E83C91]/15"
                    let iconColor = "text-[#E83C91]"

                    if (card.color.includes("green")) { iconBg = "bg-[#71dd37]/15"; iconColor = "text-[#71dd37]" }
                    if (card.color.includes("orange")) { iconBg = "bg-[#ffab00]/15"; iconColor = "text-[#ffab00]" }
                    if (card.color.includes("purple") && !card.color.includes("blue")) { iconBg = "bg-[#8592a3]/15"; iconColor = "text-[#8592a3]" } // Customers to Secondary (Gray/Blue)

                    return (
                        <Card key={i} className="border-none shadow-[0_2px_6px_0_rgba(67,89,113,0.12)] hover:shadow-lg transition-shadow bg-white rounded-xl">
                            <CardContent className="p-5">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-lg ${iconBg} flex items-center justify-center ${iconColor}`}>
                                        <Icon size={24} />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-[#a1acb8] uppercase tracking-wide">{card.label}</p>
                                        <h3 className="text-2xl font-bold text-[#566a7f]">{card.value}</h3>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>

            {/* Recent Activity Section */}
            <div className="mt-8">
                <Card className="border-none shadow-[0_2px_6px_0_rgba(67,89,113,0.12)] bg-white rounded-xl">
                    <CardHeader className="pb-0">
                        <CardTitle className="text-xl text-[#566a7f]">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="h-64 flex items-center justify-center text-[#a1acb8] border-2 border-dashed border-[#d9dee3] rounded-xl bg-neutral-50/50">
                            Chart or Recent Bookings Table will go here
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
