import { getMyBookings, deleteBooking } from "@/actions/bookings"
import { format } from "date-fns"
import { Calendar, Clock, MapPin, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { isAdmin } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"

export default async function DashboardPage() {
    const isUserAdmin = await isAdmin()
    if (isUserAdmin) {
        redirect('/admin')
    }

    const { data: bookings } = await getMyBookings()

    return (
        <div className="min-h-screen bg-neutral-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900">My Dashboard</h1>
                        <p className="text-neutral-600">Manage your appointments and bookings.</p>
                    </div>
                    <Link
                        href="/services"
                        className="px-4 py-2 bg-rose-500 text-white rounded-lg font-medium hover:bg-rose-600 transition-colors flex items-center gap-2"
                    >
                        <Plus size={18} />
                        New Booking
                    </Link>
                </div>

                <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm">
                    <div className="p-6 border-b border-neutral-100">
                        <h2 className="text-lg font-semibold">My Bookings</h2>
                    </div>

                    {!bookings || bookings.length === 0 ? (
                        <div className="p-12 text-center">
                            <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-400">
                                <Calendar size={32} />
                            </div>
                            <h3 className="text-lg font-medium text-neutral-900 mb-2">No bookings yet</h3>
                            <p className="text-neutral-500 mb-6">You haven't booked any services with us yet.</p>
                            <Link
                                href="/services"
                                className="text-rose-500 font-medium hover:text-rose-600"
                            >
                                Book your first appointment &rarr;
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-neutral-100">
                            {bookings.map((booking) => {
                                const firstApt = booking.appointments[0]
                                const date = firstApt ? new Date(firstApt.date) : new Date(booking.createdAt)

                                return (
                                    <div key={booking.id} className="p-6 hover:bg-neutral-50 transition-colors">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 rounded-lg bg-rose-100 flex items-center justify-center text-rose-500 shrink-0">
                                                    <Calendar size={20} />
                                                </div>
                                                <div>
                                                    <div className="space-y-1 mb-2">
                                                        {booking.appointments.map((apt, idx) => (
                                                            <h3 key={idx} className="font-semibold text-neutral-900">{apt.service.name}</h3>
                                                        ))}
                                                    </div>
                                                    <div className="flex items-center gap-4 mt-1 text-sm text-neutral-500">
                                                        <span className="flex items-center gap-1">
                                                            <Clock size={14} />
                                                            {format(date, 'PPP p')}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <MapPin size={14} />
                                                            7Steps Salon
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${booking.status === 'CONFIRMED' ? 'bg-green-50 text-green-700 border-green-200' :
                                                    booking.status === 'PENDING' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                                        'bg-neutral-100 text-neutral-600 border-neutral-200'
                                                    }`}>
                                                    {booking.status}
                                                </span>

                                                <form action={async () => {
                                                    'use server'
                                                    await deleteBooking(booking.id)
                                                }}>
                                                    <Button size="icon" variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                                                        <Trash2 size={18} />
                                                    </Button>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
