'use client'

import { useState, useEffect } from 'react'
import { useCart } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { IndianRupee, Trash2, ShieldCheck, CreditCard, Store } from "lucide-react"
import { useUser } from '@clerk/nextjs'
import { toast } from 'sonner'
import { createBooking } from '@/actions/bookings'
import { checkUserHasBookings } from '@/actions/user'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
    const { items, removeItem, cartTotal, clearCart } = useCart()
    const { user, isLoaded } = useUser()
    const router = useRouter()

    const [paymentMethod, setPaymentMethod] = useState<'FULL' | 'HALF' | 'ONSITE'>('FULL')
    const [isNewUser, setIsNewUser] = useState(false)
    const [isProcessing, setIsProcessing] = useState(false)

    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [phone, setPhone] = useState('')

    // Check if user is new
    useEffect(() => {
        async function checkHistory() {
            if (user) {
                // Pre-fill phone
                if (user.primaryPhoneNumber) {
                    setPhone(user.primaryPhoneNumber.phoneNumber)
                }

                // Check DB for previous bookings
                const { completedBookings } = await checkUserHasBookings(user.id)
                setIsNewUser(completedBookings === 0)
            }
        }
        checkHistory()
    }, [user])

    // Discount Logic
    // 1. Online Payment Discount: 10% (For everyone paying FULL or HALF)
    // 2. New User Discount: Additional 10% (Only for new users paying FULL or HALF)
    // 3. Onsite: 0%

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

        if (!date || !time || !phone) {
            toast.error("Please fill in all contact and schedule details")
            return
        }

        setIsProcessing(true)
        try {
            const result = await createBooking({
                items,
                totalAmount: cartTotal,
                discount,
                finalAmount: subtotalAfterDiscount,
                paymentOption: paymentMethod,
                paidAmount: amountToPay,
                userId: user.id,
                date,
                time,
                phone
            })

            if (result.success) {
                toast.success("Booking confirmed successfully!")
                clearCart()
                router.push('/dashboard')
            } else {
                toast.error("Failed to create booking")
            }
        } catch (error) {
            console.error(error)
            toast.error("Something went wrong")
        } finally {
            setIsProcessing(false)
        }
    }

    if (!isLoaded) return <div className="pt-24 text-center">Loading...</div>

    if (items.length === 0) {
        return (
            <div className="min-h-screen pt-24 pb-12 bg-neutral-50 flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold text-neutral-900 mb-4">Your cart is empty</h1>
                <Button onClick={() => router.push('/services')}>Browse Services</Button>
            </div>
        )
    }

    return (
        <div className="min-h-screen pt-24 pb-12 bg-neutral-50">
            <div className="container-custom max-w-6xl">
                <h1 className="text-3xl font-bold text-neutral-900 mb-8">Checkout</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {items.map((item, idx) => (
                                    <div key={`${item.id}-${idx}`} className="flex justify-between items-center py-4 border-b last:border-0">
                                        <div className="flex gap-4">
                                            <div className="h-16 w-24 bg-neutral-100 rounded-lg overflow-hidden">
                                                <img src={item.imageUrl || "/assets/image/salon.jpg"} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <h3 className="font-medium text-neutral-900">{item.name}</h3>
                                                <p className="text-sm text-neutral-500">{item.duration} mins</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-semibold">₹{item.price}</span>
                                            <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                                                <Trash2 size={18} />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="mb-6">
                            <CardHeader>
                                <CardTitle>Contact & Schedule</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input
                                            id="phone"
                                            placeholder="Enter your phone number"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="date">Preferred Date</Label>
                                        <Input
                                            id="date"
                                            type="date"
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="time">Preferred Time</Label>
                                        <Input
                                            id="time"
                                            type="time"
                                            value={time}
                                            onChange={(e) => setTime(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Payment Method</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <RadioGroup value={paymentMethod} onValueChange={(v: any) => setPaymentMethod(v)} className="space-y-4">

                                    <div className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'FULL' ? 'border-[#8b2457] bg-[#8b2457]/10' : 'border-neutral-200 hover:border-[#8b2457]/30'}`}>
                                        <div className="flex items-center space-x-3">
                                            <RadioGroupItem value="FULL" id="full" />
                                            <Label htmlFor="full" className="cursor-pointer font-medium">Pay Full Amount</Label>
                                        </div>
                                        <ShieldCheck className={paymentMethod === 'FULL' ? 'text-[#8b2457]' : 'text-neutral-400'} />
                                    </div>

                                    <div className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'HALF' ? 'border-[#8b2457] bg-[#8b2457]/10' : 'border-neutral-200 hover:border-[#8b2457]/30'}`}>
                                        <div className="flex items-center space-x-3">
                                            <RadioGroupItem value="HALF" id="half" />
                                            <div className="cursor-pointer">
                                                <Label htmlFor="half" className="font-medium cursor-pointer">Pay 50% Advance</Label>
                                                <p className="text-xs text-neutral-500">Pay the rest at the salon</p>
                                            </div>
                                        </div>
                                        <CreditCard className={paymentMethod === 'HALF' ? 'text-[#8b2457]' : 'text-neutral-400'} />
                                    </div>

                                    <div className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'ONSITE' ? 'border-[#8b2457] bg-[#8b2457]/10' : 'border-neutral-200 hover:border-[#8b2457]/30'}`}>
                                        <div className="flex items-center space-x-3">
                                            <RadioGroupItem value="ONSITE" id="onsite" />
                                            <Label htmlFor="onsite" className="cursor-pointer font-medium">Pay at Salon</Label>
                                        </div>
                                        <Store className={paymentMethod === 'ONSITE' ? 'text-[#8b2457]' : 'text-neutral-400'} />
                                    </div>

                                </RadioGroup>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Order Total Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Payment Details</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex justify-between text-neutral-600">
                                        <span>Subtotal</span>
                                        <span>₹{cartTotal}</span>
                                    </div>

                                    {paymentMethod !== 'ONSITE' && (
                                        <div className="flex justify-between text-blue-600 font-medium">
                                            <span>Online Payment Discount (10%)</span>
                                            <span>-₹{cartTotal * 0.10}</span>
                                        </div>
                                    )}

                                    {isNewUser && paymentMethod !== 'ONSITE' && (
                                        <div className="flex justify-between text-green-600 font-medium">
                                            <span>New User Bonus (10%)</span>
                                            <span>-₹{cartTotal * 0.10}</span>
                                        </div>
                                    )}

                                    {paymentMethod === 'ONSITE' && (
                                        <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded">
                                            Note: Discounts (Online & New User) are only available for Online Payments.
                                        </p>
                                    )}

                                    <div className="border-t pt-4 flex justify-between font-bold text-lg text-neutral-900">
                                        <span>Total</span>
                                        <span>₹{subtotalAfterDiscount}</span>
                                    </div>

                                    {paymentMethod === 'HALF' && (
                                        <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-700 flex justify-between">
                                            <span>Pay Now (50%):</span>
                                            <span className="font-bold">₹{amountToPay}</span>
                                        </div>
                                    )}

                                    {paymentMethod === 'ONSITE' && (
                                        <div className="bg-yellow-50 p-3 rounded-lg text-sm text-yellow-700">
                                            You will pay the full amount of <strong>₹{subtotalAfterDiscount}</strong> at the salon.
                                        </div>
                                    )}

                                    <Button
                                        className="w-full bg-[#8b2457] hover:bg-[#701d46] text-white text-lg py-6"
                                        onClick={handleBooking}
                                        disabled={isProcessing}
                                    >
                                        {isProcessing ? 'Processing...' : paymentMethod === 'ONSITE' ? 'Confirm Booking' : `Pay ₹${amountToPay}`}
                                    </Button>

                                    <p className="text-xs text-center text-neutral-400 mt-4">
                                        Secure payment powered by Stripe (Demo)
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
