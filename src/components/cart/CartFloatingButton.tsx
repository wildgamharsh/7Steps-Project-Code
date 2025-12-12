'use client'

import { useCart } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { ShoppingBag, ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

export function CartFloatingButton() {
    const { cartCount, cartTotal } = useCart()

    return (
        <AnimatePresence>
            {cartCount > 0 && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-neutral-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]"
                >
                    <div className="container-custom max-w-4xl flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="text-sm text-neutral-500">{cartCount} items in cart</span>
                            <span className="text-lg font-bold text-neutral-900">₹{cartTotal}</span>
                        </div>

                        <Link href="/checkout">
                            <Button className="bg-[#8b2457] hover:bg-[#701d46] text-white rounded-full px-6 py-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                                <ShoppingBag className="mr-2 h-5 w-5" />
                                Proceed to Checkout
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
