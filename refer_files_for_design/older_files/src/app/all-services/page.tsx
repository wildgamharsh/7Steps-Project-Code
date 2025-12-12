import { getAllServices } from '@/actions/catalogue'
import { CartFloatingButton } from '@/components/cart/CartFloatingButton'
import { ServiceSearchLayer } from '@/components/services/ServiceSearchLayer'

export const dynamic = 'force-dynamic'

export default async function AllServicesPage() {
    const { data: subcategories } = await getAllServices()
    const validSubcategories = (subcategories || []).map(sub => ({
        ...sub,
        createdAt: sub.createdAt instanceof Date ? sub.createdAt.toISOString() : sub.createdAt,
        updatedAt: sub.updatedAt instanceof Date ? sub.updatedAt.toISOString() : sub.updatedAt,
        services: sub.services.map(s => ({
            ...s,
            price: Number(s.price),
            createdAt: s.createdAt instanceof Date ? s.createdAt.toISOString() : s.createdAt,
            updatedAt: s.updatedAt instanceof Date ? s.updatedAt.toISOString() : s.updatedAt,
        }))
    }))

    return (
        <div className="min-h-screen bg-[#FFF5F9]">
            <main className="container mx-auto px-4 py-12">
                <ServiceSearchLayer subcategories={validSubcategories} />
            </main>

            <CartFloatingButton />
        </div>
    )
}
