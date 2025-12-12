'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { Clock, User } from "lucide-react"

type Booking = {
    id: string
    user: { name: string | null; email: string | null }
    status: string
    date: Date | string
    time: string
    totalAmount: number
    appointments: { service: { name: string } }[]
    createdAt: Date | string
}

export function RecentActivity({ bookings }: { bookings: Booking[] }) {
    return (
        <Card className="border-none shadow-[0_2px_6px_0_rgba(67,89,113,0.12)] bg-white rounded-xl">
            <CardHeader className="pb-2 border-b border-neutral-100">
                <CardTitle className="text-xl text-[#566a7f]">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
                <div className="divide-y divide-neutral-100">
                    {bookings.length === 0 ? (
                        <div className="py-8 text-center text-neutral-500">No recent activity</div>
                    ) : (
                        bookings.map((booking) => (
                            <div key={booking.id} className="py-4 flex items-center justify-between hover:bg-neutral-50/50 transition-colors px-4 -mx-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-violet-600">
                                        <User size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-[#566a7f] text-sm">
                                            {booking.user.name || "Guest User"}
                                        </h4>
                                        <p className="text-xs text-neutral-500 flex items-center gap-1">
                                            <Clock size={12} />
                                            {format(new Date(booking.createdAt), 'MMM d, h:mm a')}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <div className="flex flex-col items-end gap-1">
                                        <Badge variant="outline" className={`
                                            ${booking.status === 'CONFIRMED' ? 'bg-green-50 text-green-700 border-green-200' :
                                                booking.status === 'PENDING' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                                    'bg-neutral-100 text-neutral-600'}
                                         `}>
                                            {booking.status}
                                        </Badge>
                                        <p className="text-xs text-neutral-500 truncate max-w-[150px]">
                                            {booking.appointments.map(a => a.service.name).join(', ')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
