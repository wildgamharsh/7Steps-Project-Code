import { db } from "@/lib/db"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { IndianRupee, TrendingUp, Clock, AlertCircle, CheckCircle2 } from "lucide-react"

export default async function AdminPaymentsPage() {
    // Fetch all payments with related data
    const payments = await db.payment.findMany({
        include: {
            booking: {
                include: {
                    user: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    })

    // Calculate Metrics
    const totalRevenue = payments
        .filter(p => p.status === 'PAID')
        .reduce((acc, curr) => acc + Number(curr.amount), 0)

    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()

    const monthlyRevenue = payments
        .filter(p => {
            const date = new Date(p.createdAt)
            return p.status === 'PAID' &&
                date.getMonth() === currentMonth &&
                date.getFullYear() === currentYear
        })
        .reduce((acc, curr) => acc + Number(curr.amount), 0)

    const pendingAmount = payments
        .filter(p => p.status === 'PENDING')
        .reduce((acc, curr) => acc + Number(curr.amount), 0)

    const failedCount = payments.filter(p => p.status === 'FAILED').length

    return (

        <div className="p-6 lg:p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-[#566a7f] mb-1">Payments & Revenue</h1>
                <p className="text-[#a1acb8]">Track earnings and manage transactions.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Total Revenue */}
                <div className="bg-white rounded-xl p-5 shadow-[0_2px_6px_0_rgba(67,89,113,0.12)]">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-[#e8fadf] flex items-center justify-center text-[#71dd37]">
                            <IndianRupee size={24} />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-[#a1acb8] uppercase tracking-wide">Total Revenue</p>
                            <h3 className="text-2xl font-bold text-[#566a7f]">₹{totalRevenue.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>

                {/* This Month */}
                <div className="bg-white rounded-xl p-5 shadow-[0_2px_6px_0_rgba(67,89,113,0.12)]">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-[#fce7f3] flex items-center justify-center text-[#E83C91]">
                            <TrendingUp size={24} />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-[#a1acb8] uppercase tracking-wide">This Month</p>
                            <h3 className="text-2xl font-bold text-[#566a7f]">₹{monthlyRevenue.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>

                {/* Pending */}
                <div className="bg-white rounded-xl p-5 shadow-[0_2px_6px_0_rgba(67,89,113,0.12)]">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-[#fff2d6] flex items-center justify-center text-[#ffab00]">
                            <Clock size={24} />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-[#a1acb8] uppercase tracking-wide">Pending</p>
                            <h3 className="text-2xl font-bold text-[#566a7f]">₹{pendingAmount.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>

                {/* Failed */}
                <div className="bg-white rounded-xl p-5 shadow-[0_2px_6px_0_rgba(67,89,113,0.12)]">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-[#ffe0db] flex items-center justify-center text-[#ff3e1d]">
                            <AlertCircle size={24} />
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-[#a1acb8] uppercase tracking-wide">Failed</p>
                            <h3 className="text-2xl font-bold text-[#566a7f]">{failedCount}</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-white rounded-xl shadow-[0_2px_6px_0_rgba(67,89,113,0.12)] border-none overflow-hidden">
                <div className="p-4 border-b border-[#d9dee3]">
                    <h5 className="text-lg font-semibold text-[#566a7f] mb-0">Recent Transactions</h5>
                </div>
                <div className="table-responsive text-nowrap">
                    <Table>
                        <TableHeader>
                            <TableRow className="border-b border-[#d9dee3]">
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider pl-6">Date</TableHead>
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Customer</TableHead>
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Service</TableHead>
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Amount</TableHead>
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Status</TableHead>
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider text-right pr-6">Tx ID</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {payments.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center py-12 text-[#a1acb8] italic">
                                        No transactions found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                payments.map((payment) => (
                                    <TableRow key={payment.id} className="hover:bg-[#f5f5f9] transition-colors border-b border-[#d9dee3]/50 last:border-0">
                                        <TableCell className="pl-6">
                                            <div className="font-semibold text-[#697a8d]">
                                                {format(payment.createdAt, 'MMM d, yyyy')}
                                            </div>
                                            <div className="text-xs text-[#a1acb8]">
                                                {format(payment.createdAt, 'h:mm a')}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-semibold text-[#566a7f]">{payment.booking?.user.name || 'Guest'}</div>
                                            <div className="text-xs text-[#a1acb8]">{payment.booking?.user.email}</div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="text-[#697a8d]">{payment.booking?.paymentMethod || '-'}</div>
                                        </TableCell>
                                        <TableCell>
                                            <span className="font-bold text-[#566a7f]">₹{Number(payment.amount).toLocaleString()}</span>
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="outline"
                                                className={`
                                                    border-0 uppercase text-[11px] font-bold px-2 py-1 leading-4
                                                    ${payment.status === 'PAID' ? 'bg-[#e8fadf] text-[#71dd37]' : ''}
                                                    ${payment.status === 'PENDING' ? 'bg-[#fff2d6] text-[#ffab00]' : ''}
                                                    ${payment.status === 'FAILED' ? 'bg-[#ffe0db] text-[#ff3e1d]' : ''}
                                                    ${payment.status === 'REFUNDED' ? 'bg-[#f2f2f3] text-[#8592a3]' : ''}
                                                `}
                                            >
                                                {payment.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right font-mono text-xs text-[#a1acb8] pr-6">
                                            {payment.transactionId || '-'}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    )
}
