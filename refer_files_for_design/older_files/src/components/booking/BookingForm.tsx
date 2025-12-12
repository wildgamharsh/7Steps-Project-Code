'use client'

import { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { createAppointment } from '@/actions/appointments'
import { Service } from '@prisma/client'
import { Loader2, CheckCircle, Calendar as CalendarIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

interface BookingFormProps {
    services: Service[]
}

export function BookingForm({ services }: BookingFormProps) {
    const searchParams = useSearchParams()
    const router = useRouter()

    const [selectedServiceId, setSelectedServiceId] = useState<string>(searchParams.get('serviceId') || '')
    const [date, setDate] = useState<Date | undefined>(undefined)
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState('')

    const handleBooking = async () => {
        if (!selectedServiceId || !date) return

        setLoading(true)
        setError('')

        try {
            const result = await createAppointment({
                serviceId: selectedServiceId,
                date: date,
            })

            if (result.success) {
                setSuccess(true)
                setTimeout(() => {
                    router.push('/dashboard')
                }, 2000)
            } else {
                setError(result.error || 'Failed to book appointment')
            }
        } catch (e) {
            setError('An unexpected error occurred')
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in-up">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                    <CheckCircle size={32} />
                </div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-2">Booking Confirmed!</h2>
                <p className="text-neutral-600">Redirecting you to your dashboard...</p>
            </div>
        )
    }

    const selectedService = services.find(s => s.id === selectedServiceId)

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Selection Section */}
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>1. Select Service</CardTitle>
                        <CardDescription>Choose the treatment you would like to book.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Select value={selectedServiceId} onValueChange={setSelectedServiceId}>
                            <SelectTrigger className="w-full h-12">
                                <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent>
                                {services.map((service) => (
                                    <SelectItem key={service.id} value={service.id}>
                                        <div className="flex justify-between items-center w-full gap-4">
                                            <span className="font-medium">{service.name}</span>
                                            <span className="text-neutral-500">₹{Number(service.price)}</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {selectedService && (
                            <div className="mt-4 p-4 bg-neutral-50 rounded-lg border border-neutral-100">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-semibold text-neutral-900">{selectedService.name}</h4>
                                        <p className="text-sm text-neutral-500 mt-1">{selectedService.description}</p>
                                    </div>
                                    <span className="font-bold text-rose-600">₹{Number(selectedService.price)}</span>
                                </div>
                                <div className="mt-2 text-xs text-neutral-400 flex items-center gap-1">
                                    <CalendarIcon size={12} />
                                    {selectedService.duration} mins
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>2. Select Date</CardTitle>
                        <CardDescription>Pick a date for your appointment.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                            className="rounded-md border"
                        />
                    </CardContent>
                </Card>
            </div>

            {/* Summary Section */}
            <div>
                <Card className="sticky top-24 border-rose-100 bg-rose-50/30">
                    <CardHeader>
                        <CardTitle>Booking Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between py-2">
                            <span className="text-neutral-500">Service</span>
                            <span className="font-medium text-right">{selectedService?.name || 'Not selected'}</span>
                        </div>

                        <div className="flex justify-between py-2">
                            <span className="text-neutral-500">Date</span>
                            <span className="font-medium text-right">
                                {date ? format(date, 'PPP') : 'Not selected'}
                            </span>
                        </div>

                        <Separator />

                        <div className="flex justify-between py-2">
                            <span className="text-neutral-500">Total Amount</span>
                            <span className="font-bold text-lg text-rose-600">
                                {selectedService ? `₹${Number(selectedService.price)}` : '-'}
                            </span>
                        </div>

                        {error && (
                            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                                {error}
                            </div>
                        )}
                    </CardContent>
                    <CardFooter>
                        <Button
                            onClick={handleBooking}
                            disabled={!selectedServiceId || !date || loading}
                            className="w-full h-12 text-lg bg-rose-600 hover:bg-rose-700"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                'Confirm Booking'
                            )}
                        </Button>
                    </CardFooter>
                    <div className="px-6 pb-6 text-center">
                        <p className="text-xs text-neutral-400">
                            No payment required now. Pay at the salon.
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    )
}
