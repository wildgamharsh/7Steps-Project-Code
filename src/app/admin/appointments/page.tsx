import { getAllBookings, deleteBooking, updateBookingStatus } from "@/actions/bookings"
import { format } from "date-fns"
import { Calendar, Clock, User, Trash2, Phone, CheckCircle, PlayCircle, Undo2, XCircle, ChevronDown, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

export default async function AdminAppointmentsPage() {
    const { data: bookings } = await getAllBookings()

    // Filter bookings by status
    const activeBookings = bookings?.filter(b => b.status === 'PENDING' || b.status === 'CONFIRMED') || []
    const completedBookings = bookings?.filter(b => b.status === 'COMPLETED') || []
    const cancelledBookings = bookings?.filter(b => b.status === 'CANCELLED') || []

    return (
        <div className="p-6 lg:p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#566a7f] mb-1">Bookings</h1>
                    <p className="text-[#a1acb8]">Manage all customer bookings.</p>
                </div>
            </div>

            {/* 1. Active Bookings Section */}
            <div className="mb-6">
                <BookingTable
                    title="Active Appointments"
                    bookings={activeBookings}
                    className="border-none shadow-[0_2px_6px_0_rgba(67,89,113,0.12)] bg-white rounded-xl"
                    headerClassName="text-[#566a7f]"
                />
            </div>

            {/* 2. Completed Bookings Section */}
            <details className="group mb-4">
                <summary className="flex items-center gap-2 cursor-pointer list-none mb-4 bg-white p-4 rounded-xl shadow-sm border border-transparent hover:border-[#E83C91] transition-all">
                    <span className="p-2 bg-[#E83C91]/15 rounded-lg text-[#E83C91] group-open:rotate-90 transition-transform">
                        <ChevronRight size={18} />
                    </span>
                    <h2 className="text-lg font-bold text-[#566a7f]">Completed Appointments ({completedBookings.length})</h2>
                </summary>
                <div className="pl-0 mt-2">
                    <BookingTable
                        title="Completed History"
                        bookings={completedBookings}
                        className="border-none shadow-[0_2px_6px_0_rgba(67,89,113,0.12)] bg-white rounded-xl"
                    />
                </div>
            </details>

            {/* 3. Cancelled Bookings Section */}
            <details className="group mb-4">
                <summary className="flex items-center gap-2 cursor-pointer list-none mb-4 bg-white p-4 rounded-xl shadow-sm border border-transparent hover:border-[#ff3e1d] transition-all">
                    <span className="p-2 bg-[#ff3e1d]/15 rounded-lg text-[#ff3e1d] group-open:rotate-90 transition-transform">
                        <ChevronRight size={18} />
                    </span>
                    <h2 className="text-lg font-bold text-[#ff3e1d]">Cancelled Appointments ({cancelledBookings.length})</h2>
                </summary>
                <div className="pl-0 mt-2">
                    <BookingTable
                        title="Cancellation History"
                        bookings={cancelledBookings}
                        className="border-none shadow-[0_2px_6px_0_rgba(67,89,113,0.12)] bg-white rounded-xl opacity-80"
                    />
                </div>
            </details>
        </div>
    )
}

function BookingTable({ title, bookings, className, headerClassName }: { title: string, bookings: any[], className?: string, headerClassName?: string }) {
    if (bookings.length === 0) {
        return (
            <Card className={className}>
                <CardHeader>
                    <CardTitle className={headerClassName}>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-[#a1acb8] italic">No bookings found in this section.</p>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className={className}>
            <CardHeader className="border-b border-[#d9dee3] pb-3 mb-2">
                <CardTitle className={`text-xl ${headerClassName}`}>{title}</CardTitle>
            </CardHeader>
            <div className="table-responsive text-nowrap">
                <Table>
                    <TableHeader>
                        <TableRow className="border-b border-[#d9dee3]">
                            <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Customer</TableHead>
                            <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Services</TableHead>
                            <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Date & Time</TableHead>
                            <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Status</TableHead>
                            <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {bookings.map((booking) => {
                            const firstApt = booking.appointments[0]
                            const date = firstApt ? new Date(firstApt.date) : new Date(booking.createdAt)

                            return (
                                <TableRow key={booking.id} className="hover:bg-[#f5f5f9] transition-colors border-b border-[#d9dee3]/50 last:border-0">
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-[#f5f5f9] flex items-center justify-center text-[#697a8d]">
                                                <User size={14} />
                                            </div>
                                            <div>
                                                <div className="font-medium text-[#697a8d]">{booking.user.name || 'Guest'}</div>
                                                <div className="text-xs text-[#a1acb8]">{booking.user.email}</div>
                                                {booking.user.phone && (
                                                    <div className="flex items-center gap-1 text-xs text-[#a1acb8] mt-1">
                                                        <Phone size={10} />
                                                        {booking.user.phone}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            {booking.appointments.map((apt: any, idx: number) => (
                                                <div key={idx} className="text-sm font-medium text-[#697a8d]">
                                                    • {apt.service.name}
                                                </div>
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col gap-1 text-sm text-[#697a8d]">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} />
                                                <span>{format(date, 'MMM d, yyyy')}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock size={14} />
                                                <span>{format(date, 'h:mm a')}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={`
                                            border-0 uppercase text-[11px] font-bold px-2 py-1 leading-4
                                            ${booking.status === 'CONFIRMED' ? 'bg-[#e8fadf] text-[#71dd37]' : ''}
                                            ${booking.status === 'PENDING' ? 'bg-[#fff2d6] text-[#ffab00]' : ''}
                                            ${booking.status === 'COMPLETED' ? 'bg-[#fce7f3] text-[#E83C91]' : ''}
                                            ${booking.status === 'CANCELLED' ? 'bg-[#ffe0db] text-[#ff3e1d]' : ''}
                                        `}>
                                            {booking.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">

                                            {/* PENDING ACTIONS */}
                                            {booking.status === 'PENDING' && (
                                                <>
                                                    <form action={async () => {
                                                        'use server'
                                                        await updateBookingStatus(booking.id, 'CONFIRMED')
                                                    }}>
                                                        <Button size="icon" variant="ghost" className="text-[#71dd37] hover:text-[#71dd37] hover:bg-[#71dd37]/15" title="Confirm Booking">
                                                            <CheckCircle size={18} />
                                                        </Button>
                                                    </form>

                                                    <form action={async () => {
                                                        'use server'
                                                        await updateBookingStatus(booking.id, 'CANCELLED')
                                                    }}>
                                                        <Button size="icon" variant="ghost" className="text-[#ff3e1d] hover:text-[#ff3e1d] hover:bg-[#ff3e1d]/15" title="Cancel Booking">
                                                            <XCircle size={18} />
                                                        </Button>
                                                    </form>
                                                </>
                                            )}

                                            {/* CONFIRMED ACTIONS */}
                                            {booking.status === 'CONFIRMED' && (
                                                <>
                                                    <form action={async () => {
                                                        'use server'
                                                        await updateBookingStatus(booking.id, 'COMPLETED')
                                                    }}>
                                                        <Button size="icon" variant="ghost" className="text-[#E83C91] hover:text-[#E83C91] hover:bg-[#E83C91]/15" title="Mark as Completed">
                                                            <PlayCircle size={18} />
                                                        </Button>
                                                    </form>

                                                    <form action={async () => {
                                                        'use server'
                                                        await updateBookingStatus(booking.id, 'PENDING')
                                                    }}>
                                                        <Button size="sm" variant="ghost" className="text-[#ffab00] hover:text-[#ffab00] hover:bg-[#ffab00]/15 text-xs px-2" title="Undo Confirmation to Cancel">
                                                            <Undo2 size={14} className="mr-1" /> Undo
                                                        </Button>
                                                    </form>
                                                </>
                                            )}

                                            {/* COMPLETED ACTIONS */}
                                            {booking.status === 'COMPLETED' && (
                                                <form action={async () => {
                                                    'use server'
                                                    await updateBookingStatus(booking.id, 'CONFIRMED')
                                                }}>
                                                    <Button size="icon" variant="ghost" className="text-[#8592a3] hover:text-[#8592a3] hover:bg-[#8592a3]/15" title="Undo Completion">
                                                        <Undo2 size={18} />
                                                    </Button>
                                                </form>
                                            )}

                                            {/* CANCELLED ACTIONS */}
                                            {booking.status === 'CANCELLED' && (
                                                <form action={async () => {
                                                    'use server'
                                                    await updateBookingStatus(booking.id, 'PENDING')
                                                }}>
                                                    <Button size="sm" variant="ghost" className="text-[#8592a3] hover:text-[#8592a3] hover:bg-[#8592a3]/15 text-xs px-2" title="Restore to Pending">
                                                        <Undo2 size={14} className="mr-1" /> Restore
                                                    </Button>
                                                </form>
                                            )}

                                            {booking.status === 'CANCELLED' && (
                                                <form action={async () => {
                                                    'use server'
                                                    await deleteBooking(booking.id)
                                                }}>
                                                    <Button size="icon" variant="ghost" className="text-[#ff3e1d] hover:bg-[#ff3e1d]/10 opacity-50 hover:opacity-100" title="Delete Permanently">
                                                        <Trash2 size={18} />
                                                    </Button>
                                                </form>
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </div>
        </Card>
    )
}
