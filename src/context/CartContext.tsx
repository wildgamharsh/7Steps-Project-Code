'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { toast } from 'sonner'

export type CartItem = {
    id: string
    name: string
    price: number
    duration: number
    imageUrl?: string
    variantId?: string
    serviceId?: string // Original Service ID for DB linking
}

interface CartContextType {
    items: CartItem[]
    addItem: (item: CartItem) => void
    removeItem: (id: string) => void
    clearCart: () => void
    cartTotal: number
    cartCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])
    const [isLoaded, setIsLoaded] = useState(false)

    // Load from local storage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('cart')
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart))
            } catch (e) {
                console.error('Failed to parse cart', e)
            }
        }
        setIsLoaded(true)
    }, [])

    // Save to local storage whenever items change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('cart', JSON.stringify(items))
        }
    }, [items, isLoaded])

    const addItem = (item: CartItem) => {
        setItems((prev) => {
            if (prev.find((i) => i.id === item.id)) {
                toast.info('Item already in cart')
                return prev
            }
            toast.success('Added to cart')
            return [...prev, item]
        })
    }

    const removeItem = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id))
        toast.success('Removed from cart')
    }

    const clearCart = () => {
        setItems([])
        localStorage.removeItem('cart')
    }

    const cartTotal = items.reduce((total, item) => total + item.price, 0)

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, clearCart, cartTotal, cartCount: items.length }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context
}
