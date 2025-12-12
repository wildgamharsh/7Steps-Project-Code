import { db } from "@/lib/db"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"

export default async function AdminCustomersPage() {
    const customers = await db.user.findMany({
        where: {
            role: 'CUSTOMER'
        },
        include: {
            _count: {
                select: { appointments: true }
            },
            appointments: {
                orderBy: { date: 'desc' },
                take: 1
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    })

    return (

        <div className="p-6 lg:p-8">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-[#566a7f] mb-1">Customers</h1>
                <p className="text-[#a1acb8]">View and manage your customer base.</p>
            </div>

            <div className="bg-white rounded-xl shadow-[0_2px_6px_0_rgba(67,89,113,0.12)] border-none overflow-hidden">
                <div className="p-4 border-b border-[#d9dee3]">
                    <h5 className="text-lg font-semibold text-[#566a7f] mb-0">Customer List</h5>
                </div>
                <div className="table-responsive text-nowrap">
                    <Table>
                        <TableHeader>
                            <TableRow className="border-b border-[#d9dee3]">
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider pl-6">Customer</TableHead>
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Contact</TableHead>
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Joined</TableHead>
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider">Visits</TableHead>
                                <TableHead className="text-xs font-bold text-[#a1acb8] uppercase tracking-wider text-right pr-6">Last Visit</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customers.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-12 text-[#a1acb8] italic">
                                        No customers found yet.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                customers.map((customer) => (
                                    <TableRow key={customer.id} className="hover:bg-[#f5f5f9] transition-colors border-b border-[#d9dee3]/50 last:border-0">
                                        <TableCell className="pl-6">
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-10 w-10">
                                                    <AvatarImage src="" />
                                                    <AvatarFallback className="bg-[#fce7f3] text-[#E83C91] font-bold">
                                                        {customer.name?.charAt(0).toUpperCase() || 'C'}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div className="font-semibold text-[#566a7f]">{customer.name || 'Guest User'}</div>
                                                    <div className="text-xs text-[#a1acb8] font-mono">ID: {customer.id.slice(0, 8)}...</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col gap-1">
                                                <span className="text-sm text-[#697a8d]">{customer.email}</span>
                                                {customer.phone && (
                                                    <span className="text-xs text-[#a1acb8]">{customer.phone}</span>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-[#697a8d]">
                                            {format(customer.createdAt, 'MMM d, yyyy')}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="rounded-md border-0 bg-[#f2f2f3] text-[#566a7f]">
                                                {customer._count.appointments} Visits
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right text-[#697a8d] pr-6">
                                            {customer.appointments[0] ? format(customer.appointments[0].date, 'MMM d, yyyy') : '-'}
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
