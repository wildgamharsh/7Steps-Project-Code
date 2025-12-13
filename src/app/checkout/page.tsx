'use client'

import { useState, useEffect } from 'react'
import { useCart } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { IndianRupee, Trash2, ShieldCheck, CreditCard, Store, LockKeyhole, Mail, Phone, User, MapPin } from "lucide-react"
import { useUser } from '@clerk/nextjs'
import { toast } from 'sonner'
import { createBooking } from '@/actions/bookings'
import { checkUserHasBookings, getUserProfile } from '@/actions/user'
import { useRouter } from 'next/navigation'
import { DateTimePicker } from '@/components/booking/DateTimePicker'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'

export default function CheckoutPage() {
    const { items, removeItem, cartTotal, clearCart } = useCart()
    const { user, isLoaded } = useUser()
    const router = useRouter()

    const [paymentMethod, setPaymentMethod] = useState<'FULL' | 'HALF' | 'ONSITE'>('FULL')
    const [isNewUser, setIsNewUser] = useState(false)
    const [isProcessing, setIsProcessing] = useState(false)

    // Form State
    const [date, setDate] = useState<Date>()
    const [time, setTime] = useState('')

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')

    const [errors, setErrors] = useState<{ name?: string, email?: string, phone?: string }>({})

    // Check user history and fetch profile
    useEffect(() => {
        async function checkHistory() {
            if (user) {
                // Pre-fill Email
                if (user.primaryEmailAddress) {
                    setEmail(user.primaryEmailAddress.emailAddress)
                }
                // Pre-fill Name
                if (user.fullName) {
                    setName(user.fullName)
                }

                // 1. Check for existing phone number/profile in DB first (persistence)
                const profile = await getUserProfile(user.id)
                if (profile.success) {
                    if (profile.phone) setPhone(profile.phone)
                    // You could also pre-fill name from DB if it exists and Clerk is empty
                } else if (user.primaryPhoneNumber) {
                    // Fallback to Clerk phone if DB is empty
                    setPhone(user.primaryPhoneNumber.phoneNumber)
                }

                // 2. Check DB for previous bookings
                const { completedBookings } = await checkUserHasBookings(user.id)
                setIsNewUser(completedBookings === 0)
            }
        }
        checkHistory()
    }, [user])

    // Validation Helpers
    const validateForm = () => {
        const newErrors: any = {}
        let isValid = true

        if (!name.trim()) {
            newErrors.name = "Full name is required"
            isValid = false
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!email.trim() || !emailRegex.test(email)) {
            newErrors.email = "Valid email is required"
            isValid = false
        }

        const phoneRegex = /^[6-9]\d{9}$/
        // Strip country code if present just for regex check, or simpler: assume 10 digits
        // For simplicity, let's validate that it looks like a phone number (10 digits for India)
        const cleanPhone = phone.replace(/\D/g, '')
        if (!phone.trim() || cleanPhone.length < 10) {
            newErrors.phone = "Valid 10-digit mobile number is required"
            isValid = false
        }

        setErrors(newErrors)
        return isValid
    }

    // Discount Logic
    let discountPercentage = 0
    if (paymentMethod !== 'ONSITE') {
        discountPercentage += 0.10 // Base Online Discount
        if (isNewUser) {
            discountPercentage += 0.10 // New User Bonus
        }
    }

    const discount = cartTotal * discountPercentage
    const subtotalAfterDiscount = cartTotal - discount

    const amountToPay = paymentMethod === 'HALF'
        ? subtotalAfterDiscount / 2
        : paymentMethod === 'FULL'
            ? subtotalAfterDiscount
            : 0 // Onsite pays 0 now

    const handleBooking = async () => {
        if (!user) {
            toast.error("Please sign in to complete your booking")
            return
        }

        if (!validateForm()) {
            toast.error("Please correct the errors in the contact form")
            return
        }

        if (!date || !time) {
            toast.error("Please select a date and time")
            return
        }

        setIsProcessing(true)
        try {
            const formattedDate = format(date, 'yyyy-MM-dd')

            const result = await createBooking({
                items: items.map(item => ({
                    id: item.serviceId || item.id.split('-')[0], // Use explicit serviceId or fallback to parsing composite ID
                    price: item.price,
                    variantId: item.variantId
                })),
                totalAmount: cartTotal,
                discount,
                finalAmount: subtotalAfterDiscount,
                paymentOption: paymentMethod,
                paidAmount: amountToPay,
                userId: user.id,
                date: formattedDate,
                time,
                phone,
                name,
                email
            })

            if (result.success) {
                toast.success("Booking confirmed successfully! 🎉")
                clearCart()
                router.push('/dashboard')
            } else {
                // Handle invalid items validation
                if (result.invalidIds && Array.isArray(result.invalidIds)) {
                    toast.error("Removing unavailable services from your cart...")

                    // Remove each invalid item from cart
                    result.invalidIds.forEach((id: string) => {
                        removeItem(id)
                    })

                    setTimeout(() => {
                        toast.info("Unavailable items removed. Please review your cart and try again.")
                    }, 1000)
                } else {
                    // Display specific error message from server
                    toast.error(result.error || "Failed to create booking")
                    console.error("Booking error:", result.error)
                }
            }
        } catch (error: any) {
            console.error("Unexpected error:", error)
            toast.error(error.message || "Something went wrong. Please try again.")
        } finally {
            setIsProcessing(false)
        }
    }

    if (!isLoaded) return <div className="pt-24 text-center">Loading...</div>

    if (items.length === 0) {
        return (
            <div
                className="min-h-screen pt-24 pb-12 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('/assets/image/misc/empty_cart.jpeg')` }}
            />
        )
    }

    return (
        <div className="min-h-screen pt-24 pb-12 bg-[#FFF5F9]">
            <div className="container-custom max-w-7xl px-4 md:px-6">
                <h1 className="text-3xl font-bold text-[#43334C] mb-8">Checkout</h1>

                <div className="grid lg:grid-cols-12 gap-8 items-start">

                    {/* LEFT COLUMN: Forms */}
                    <div className="lg:col-span-7 space-y-8">

                        {/* Contact Information */}
                        <section className="space-y-4">
                            <h2 className="text-xl font-semibold text-[#43334C]">Contact Information</h2>
                            <Card className="border shadow-md border-neutral-100 rounded-2xl overflow-hidden bg-white">
                                <CardContent className="p-6 md:p-8 space-y-5">
                                    <div className="space-y-4">
                                        <Label className="text-sm font-medium text-[#43334C]">Full Name <span className="text-[#E83C91]">*</span></Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3.5 h-5 w-5 text-[#E83C91]" />
                                            <Input
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="Enter full name"
                                                className={cn("pl-10 h-12 rounded-xl bg-white border-neutral-300 focus:border-[#E83C91] focus:ring-[#E83C91]/20 shadow-sm transition-all", errors.name && "border-red-500")}
                                            />
                                        </div>
                                        {errors.name && <p className="text-xs text-red-600 font-medium ml-1">{errors.name}</p>}
                                    </div>

                                    <div className="space-y-4">
                                        <Label className="text-sm font-medium text-[#43334C]">Email Address <span className="text-[#E83C91]">*</span></Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3.5 h-5 w-5 text-[#E83C91]" />
                                            <Input
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="Enter email address"
                                                className={cn("pl-10 h-12 rounded-xl bg-white border-neutral-300 focus:border-[#E83C91] focus:ring-[#E83C91]/20 shadow-sm transition-all", errors.email && "border-red-500")}
                                                disabled // Keep email linked to account for now
                                            />
                                        </div>
                                        {errors.email && <p className="text-xs text-red-600 font-medium ml-1">{errors.email}</p>}
                                    </div>

                                    <div className="space-y-4">
                                        <Label className="text-sm font-medium text-[#43334C]">Phone Number <span className="text-[#E83C91]">*</span></Label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-3.5 h-5 w-5 text-[#E83C91]" />
                                            <span className="absolute left-10 top-3.5 text-sm font-semibold text-neutral-700">+91</span>
                                            <div className="absolute left-[3.5rem] top-3 h-6 border-r border-neutral-300 mx-2"></div>
                                            <Input
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="98765 43210"
                                                className={cn("pl-20 h-12 rounded-xl bg-white border-neutral-300 focus:border-[#E83C91] focus:ring-[#E83C91]/20 shadow-sm transition-all", errors.phone && "border-red-500")}
                                            />
                                        </div>
                                        {errors.phone && <p className="text-xs text-red-600 font-medium ml-1">{errors.phone}</p>}
                                    </div>

                                </CardContent>
                            </Card>
                        </section>

                        {/* Preferred Schedule */}
                        <section className="space-y-4">
                            <h2 className="text-xl font-bold text-[#43334C]">Preferred Schedule</h2>
                            <Card className="border shadow-md border-neutral-100 rounded-2xl overflow-hidden bg-white/80 backdrop-blur-sm">
                                <CardContent className="p-6 md:p-8">
                                    <DateTimePicker
                                        date={date}
                                        time={time}
                                        onDateChange={setDate}
                                        onTimeChange={setTime}
                                    />
                                </CardContent>
                            </Card>
                        </section>


                    </div>

                    {/* RIGHT COLUMN: Review & Pay */}
                    <div className="lg:col-span-5 relative">
                        <div className="sticky top-24 space-y-4">
                            <h2 className="text-xl font-bold text-[#43334C]">Review your cart</h2>
                            <Card className="border-none shadow-lg rounded-2xl overflow-hidden bg-white">
                                <CardContent className="p-6 md:p-8 space-y-6">
                                    {/* Items List */}
                                    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-pink-100">
                                        {items.map((item, idx) => (
                                            <div key={`${item.id}-${idx}`} className="flex gap-3 items-center py-4 border-b border-neutral-50 last:border-0">
                                                <div className="h-16 w-16 bg-neutral-100 rounded-lg overflow-hidden shrink-0">
                                                    <img src={item.imageUrl || "/assets/image/salon-interior-2.jpg"} className="w-full h-full object-cover" />
                                                </div>

                                                <div className="flex-1 min-w-0 px-1">
                                                    <h4 className="font-bold text-[#43334C] text-lg leading-tight truncate">{item.name}</h4>
                                                    <p className="text-sm text-neutral-500 font-medium mt-0.5">{item.duration} mins</p>
                                                </div>

                                                <div className="flex items-center gap-3 shrink-0 pl-2">
                                                    <p className="font-bold text-lg text-[#E83C91]">₹{item.price}</p>
                                                    <button
                                                        onClick={() => removeItem(item.id)}
                                                        className="text-neutral-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-all"
                                                        title="Remove item"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Discount Code Input (Visual Only for now) */}
                                    <div className="flex gap-2">
                                        <Input placeholder="Discount code" className="h-10 rounded-lg bg-white border-neutral-300 focus:border-[#E83C91] focus:ring-[#E83C91]/20 shadow-sm text-sm" />
                                        <Button variant="outline" className="h-10 text-[#E83C91] border-[#E83C91]/30 hover:bg-pink-50">Apply</Button>
                                    </div>

                                    {/* Payment Method - Moved Here */}
                                    <div className="pt-4 border-t border-neutral-100 space-y-3">
                                        <h3 className="font-semibold text-[#43334C] text-sm">Select Payment Method</h3>
                                        <RadioGroup value={paymentMethod} onValueChange={(v: any) => setPaymentMethod(v)} className="space-y-3">
                                            <div className={cn("flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all shadow-sm", paymentMethod === 'FULL' ? "border-[#E83C91] bg-pink-50/50" : "border-neutral-200 hover:border-pink-200 bg-white")}>
                                                <div className="flex items-center space-x-3">
                                                    <RadioGroupItem value="FULL" id="full" className="text-[#E83C91] border-[#E83C91] h-4 w-4" />
                                                    <Label htmlFor="full" className="cursor-pointer font-medium text-[#43334C] text-sm">Pay Full <span className="text-[#E83C91] text-xs font-normal ml-0.5">(10% Off)</span></Label>
                                                </div>
                                                <ShieldCheck className={paymentMethod === 'FULL' ? 'text-[#E83C91]' : 'text-neutral-400'} size={18} />
                                            </div>

                                            <div className={cn("flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all shadow-sm", paymentMethod === 'HALF' ? "border-[#E83C91] bg-pink-50/50" : "border-neutral-200 hover:border-pink-200 bg-white")}>
                                                <div className="flex items-center space-x-3">
                                                    <RadioGroupItem value="HALF" id="half" className="text-[#E83C91] border-[#E83C91] h-4 w-4" />
                                                    <div className="cursor-pointer">
                                                        <Label htmlFor="half" className="font-medium cursor-pointer text-[#43334C] text-sm">Pay 50% Advance</Label>
                                                        <p className="text-[10px] text-neutral-600">Rest at center <span className="text-[#E83C91]">(10% Off)</span></p>
                                                    </div>
                                                </div>
                                                <CreditCard className={paymentMethod === 'HALF' ? 'text-[#E83C91]' : 'text-neutral-400'} size={18} />
                                            </div>

                                            <div className={cn("flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all shadow-sm", paymentMethod === 'ONSITE' ? "border-[#E83C91] bg-pink-50/50" : "border-neutral-200 hover:border-pink-200 bg-white")}>
                                                <div className="flex items-center space-x-3">
                                                    <RadioGroupItem value="ONSITE" id="onsite" className="text-[#E83C91] border-[#E83C91] h-4 w-4" />
                                                    <Label htmlFor="onsite" className="cursor-pointer font-medium text-[#43334C] text-sm">Pay at Center</Label>
                                                </div>
                                                <Store className={paymentMethod === 'ONSITE' ? 'text-[#E83C91]' : 'text-neutral-400'} size={18} />
                                            </div>
                                        </RadioGroup>
                                    </div>

                                    {/* Summary */}
                                    <div className="space-y-3 pt-4 border-t border-neutral-100">
                                        <div className="flex justify-between text-sm text-neutral-600">
                                            <span>Subtotal</span>
                                            <span>₹{cartTotal}</span>
                                        </div>

                                        {(discount > 0) && (
                                            <div className="flex justify-between text-sm text-green-600 font-medium">
                                                <span>Discount</span>
                                                <span>-₹{discount.toFixed(2)}</span>
                                            </div>
                                        )}

                                        <div className="flex justify-between text-lg font-bold text-[#43334C] pt-2">
                                            <span>Total</span>
                                            <span>₹{subtotalAfterDiscount.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    {/* Warnings/Notes */}
                                    {paymentMethod === 'ONSITE' && (
                                        <div className="bg-amber-50 rounded-lg p-3 text-xs text-amber-700 leading-relaxed">
                                            Online discounts are not available for Pay at Center.
                                        </div>
                                    )}

                                    {/* Action Button */}
                                    <Button
                                        onClick={handleBooking}
                                        disabled={isProcessing}
                                        className="w-full h-14 text-lg bg-[#E83C91] hover:bg-[#D4287D] shadow-lg shadow-pink-200 rounded-xl"
                                    >
                                        {isProcessing ? 'Processing...' : paymentMethod === 'ONSITE' ? 'Confirm Booking' : `Pay ₹${amountToPay.toFixed(2)}`}
                                    </Button>

                                    <div className="flex items-center justify-center gap-2 text-neutral-400">
                                        <LockKeyhole size={14} />
                                        <span className="text-xs">Secure Checkout - SSL Encrypted</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
