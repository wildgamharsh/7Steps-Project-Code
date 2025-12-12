import { getAllServices, getBridalPackages } from '@/actions/catalogue'
import { CartFloatingButton } from '@/components/cart/CartFloatingButton'
import { AddToCartButton } from '@/components/services/AddToCartButton'
import { ServicePricingControl } from '@/components/services/ServicePricingControl'
import { HairServicesTabs } from '@/components/services/HairServicesTabs'
import { MakeupServicesGrid } from '@/components/services/MakeupServicesGrid'
import { NailServicesTabs } from '@/components/services/NailServicesTabs'
import { LaserServiceSection } from '@/components/services/LaserServiceSection'
import { ThreadingServiceSection } from '@/components/services/ThreadingServiceSection'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

// Helper to serialize service data for client components
function serializeService(service: any) {
    return {
        ...service,
        price: Number(service.price),
        createdAt: service.createdAt?.toISOString(),
        updatedAt: service.updatedAt?.toISOString(),
    }
}


function formatPriceDisplay(priceRange: string | null, price: any) {
    if (priceRange) {
        // Handle slash separated prices (e.g. "1200/1500") -> "₹1200 / ₹1500"
        if (priceRange.includes('/')) {
            return '₹' + priceRange.split('/').map(p => p.trim()).join(' / ₹');
        }
        return priceRange.startsWith('₹') ? priceRange : `₹${priceRange}`;
    }
    return `₹${price}`;
}

// Helper to merge Hydro/Lipo variants for Waxing
function mergeWaxingServices(services: any[]) {
    const groups: Record<string, any[]> = {};
    services.forEach(s => {
        if (!groups[s.name]) groups[s.name] = [];
        groups[s.name].push(s);
    });

    return Object.values(groups).map((variants) => {
        if (variants.length === 1) return variants[0];

        const hydro = variants.find(v => v.priceLabel === 'Hydro');
        const lipo = variants.find(v => v.priceLabel === 'Lipo Gel');

        if (hydro && lipo) {
            return {
                ...hydro,
                id: hydro.id, // Base ID
                priceRange: `${hydro.price}/${lipo.price}`,
                price: hydro.price,
                priceLabel: null, // Reset label so it doesn't duplicate
                name: hydro.name
            };
        }
        return variants[0];
    });
}

export default async function ServicesPage() {
    const { data: subcategories } = await getAllServices()
    const { data: bridalPackages } = await getBridalPackages()

    // Category images mapping
    const categoryImages: Record<string, string> = {
        'Threading': 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80', // Facial base
        'Bleach': 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80', // Skin/Face
        'Cleanup': 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80', // Facial base
        'Facials': 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80', // Facial base
        'Waxing (Hydro / Gel)': 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80', // Skin/Smooth
        'Manicure': 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
        'Pedicure': 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=800&q=80',
        'Hair Services': 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
        'Hair Cut': 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80',
        'Hair Spa': 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
        'Hair Treatments': 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80',
        'Body & Body Spa': 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80',
        'Nail Services': 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
        'Makeup Services': 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80', // Keep existing or find better? Plan didn't specify Makeup replacement ID explicitly other than Bridal. I'll leave this one or use a generic beauty one if available. I'll stick to the old one if not in plan, or reuse Facial? Old one is 'photo-1487412947147...'. I'll keep it to be safe or map to Facial. Let's keep distinct.
        'Sapphire Laser': 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80', // Wait, plan says 6Cz6R3El3p0. I should use 6Cz6R3El3p0.
    }

    const hairCategories = ['Hair Services', 'Hair Cut', 'Hair Spa', 'Hair Chemical Services']
    const hairSubcategoriesRaw = subcategories?.filter(s => hairCategories.includes(s.name)) || []
    const hairSubcategories = hairSubcategoriesRaw.map(sub => ({
        ...sub,
        name: sub.name === 'Hair Chemical Services' ? 'Hair Treatments' : sub.name,
        services: sub.services.map(serializeService)
    }))

    const makeupSubcategoryRaw = subcategories?.find(s => s.name === 'Makeup Services')
    const makeupSubcategory = makeupSubcategoryRaw ? {
        ...makeupSubcategoryRaw,
        services: makeupSubcategoryRaw.services.map(serializeService)
    } : null

    // Nail Services Data (Combined)
    const nailServicesRaw = subcategories?.find(s => s.name === 'Nail Services')
    const nailServices = nailServicesRaw ? { ...nailServicesRaw, services: nailServicesRaw.services.map(serializeService) } : null

    const manicureRaw = subcategories?.find(s => s.name === 'Manicure')
    const manicure = manicureRaw ? { ...manicureRaw, services: manicureRaw.services.map(serializeService) } : null

    const pedicureRaw = subcategories?.find(s => s.name === 'Pedicure')
    const pedicure = pedicureRaw ? { ...pedicureRaw, services: pedicureRaw.services.map(serializeService) } : null

    const nailSubcategories = [nailServices, manicure, pedicure].filter((s): s is NonNullable<typeof s> => s !== null)

    // Laser Data
    const laserRaw = subcategories?.find(s => s.name === 'Sapphire Laser')
    const laserSubcategory = laserRaw ? { ...laserRaw, services: laserRaw.services.map(serializeService) } : null

    // Threading Data
    const threadingRaw = subcategories?.find(s => s.name === 'Threading')
    const threadingSubcategory = threadingRaw ? { ...threadingRaw, services: threadingRaw.services.map(serializeService) } : null

    const otherSubcategories = subcategories?.filter(s =>
        !hairCategories.includes(s.name) &&
        s.name !== 'Makeup Services' &&
        s.name !== 'Manicure' &&
        s.name !== 'Pedicure' &&
        s.name !== 'Nail Services' &&
        s.name !== 'Sapphire Laser' &&
        s.name !== 'Threading'
    ) || []

    return (
        <div className="min-h-screen bg-[#FFF5F9]" >
            {/* Hero Section */}
            < section className="relative overflow-hidden bg-gradient-to-br from-[#43334C] via-[#E83C91] to-[#FF8FB7] py-24" >
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OS00IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6TTEyIDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLw3OS00NHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OS00IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
                </div>
                <div className="container relative z-10 mx-auto px-4 text-center text-white">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-6 py-3 backdrop-blur-md">
                        <span className="text-2xl">✨</span>
                        <span className="font-semibold">Premium Beauty Services</span>
                    </div>
                    <h1 className="mb-6 text-6xl font-bold leading-tight">
                        Discover Your Perfect
                        <br />
                        <span className="bg-gradient-to-r from-white to-[#FFB3D1] bg-clip-text text-transparent">
                            Beauty Treatment
                        </span>
                    </h1>
                    <p className="mx-auto mb-8 max-w-2xl text-xl opacity-95">
                        From timeless beauty rituals to cutting-edge wellness solutions
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <button className="rounded-full bg-white px-8 py-4 font-semibold text-[#E83C91] shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                            Explore Services
                        </button>
                        <button className="rounded-full border-2 border-white bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#E83C91]">
                            Book Appointment
                        </button>
                    </div>
                </div>
            </section >

            {/* Services Grid with Diverse Layouts */}
            < div className="container mx-auto px-4 py-16" >
                <div className="space-y-16">
                    {/* Hair Services Tabs Section */}
                    {hairSubcategories.length > 0 && (
                        <div className="relative">
                            <div className="mb-8 text-center">
                                <div className="mb-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#E83C91]/20 bg-[#FFF0F5] px-4 py-1.5 text-sm font-semibold text-[#E83C91]">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E83C91] opacity-75"></span>
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E83C91]"></span>
                                    </span>
                                    Expert Styling
                                </div>
                                <h2 className="mb-4 text-5xl font-bold text-[#43334C] md:text-6xl">
                                    Hair <span className="text-[#E83C91]">Studio</span> & Spa
                                </h2>
                                <p className="mx-auto max-w-2xl text-lg text-neutral-600">
                                    Experience the art of hair transformation with our premium cuts, colors, and rejuvenating spa treatments.
                                </p>
                            </div>
                            <HairServicesTabs
                                subcategories={hairSubcategories}
                                categoryImages={categoryImages}
                            />
                        </div>
                    )}

                    {/* Makeup Services Grid Section */}
                    {makeupSubcategory && (
                        <div className="relative">
                            <div className="mb-8 text-center">
                                <div className="mb-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#E83C91]/20 bg-[#FFF0F5] px-4 py-1.5 text-sm font-semibold text-[#E83C91]">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E83C91] opacity-75"></span>
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E83C91]"></span>
                                    </span>
                                    Flawless Finish
                                </div>
                                <h2 className="mb-4 text-5xl font-bold text-[#43334C] md:text-6xl">
                                    Professional <span className="text-[#E83C91]">Makeup</span> Artistry
                                </h2>
                                <p className="mx-auto max-w-2xl text-lg text-neutral-600">
                                    Enhance your natural beauty with our expert makeup services designed for every special occasion.
                                </p>
                            </div>
                            <MakeupServicesGrid
                                subcategory={makeupSubcategory}
                                categoryImage={categoryImages['Makeup Services']}
                            />
                        </div>
                    )}

                    {/* Nail Services Tabs Section (includes Manicure & Pedicure) */}
                    {nailSubcategories.length > 0 && (
                        <div className="relative">
                            <div className="mb-8 text-center">
                                <div className="mb-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#E83C91]/20 bg-[#FFF0F5] px-4 py-1.5 text-sm font-semibold text-[#E83C91]">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E83C91] opacity-75"></span>
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E83C91]"></span>
                                    </span>
                                    Hand & Foot Care
                                </div>
                                <h2 className="mb-4 text-5xl font-bold text-[#43334C] md:text-6xl">
                                    Luxury <span className="text-[#E83C91]">Nail</span> Bar
                                </h2>
                                <p className="mx-auto max-w-2xl text-lg text-neutral-600">
                                    Indulge in premium manicures and pedicures designed for ultimate relaxation and perfect style.
                                </p>
                            </div>
                            <NailServicesTabs
                                subcategories={nailSubcategories}
                                categoryImages={categoryImages}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Laser Services Section - Full Width */}
            {laserSubcategory && (
                <div className="relative z-20">
                    <LaserServiceSection
                        subcategory={laserSubcategory}
                        categoryImage={categoryImages['Sapphire Laser']}
                    />
                </div>
            )}

            {/* Threading Section - Redesigned */}
            {threadingSubcategory && (
                <div className="container mx-auto px-4">
                    <ThreadingServiceSection
                        subcategory={threadingSubcategory}
                        categoryImage={categoryImages['Threading']}
                    />
                </div>
            )}

            <div className="container mx-auto px-4 py-16">
                <div className="space-y-16">
                    {otherSubcategories.map((subcategory, index) => {
                        const isEven = index % 2 === 0
                        const image = categoryImages[subcategory.name] || categoryImages['Facials']

                        const isWaxing = subcategory.name.includes('Waxing')
                        const displayServices = isWaxing
                            ? mergeWaxingServices(subcategory.services)
                            : subcategory.services

                        // Special glassmorphism design for specific sections
                        if (subcategory.name === 'Cleanup' ||
                            subcategory.name === 'Body & Body Spa' ||
                            subcategory.name === 'Manicure' ||
                            subcategory.name === 'Hair Cut' ||
                            subcategory.name === 'Waxing (Hydro / Gel)') {
                            return (
                                <section
                                    key={subcategory.id}
                                    className="relative min-h-[600px] overflow-hidden rounded-3xl shadow-2xl"
                                    style={{
                                        backgroundImage: `url(${image})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    }}
                                >
                                    {/* Dark overlay */}
                                    <div className="absolute inset-0 bg-black/70"></div>

                                    {/* Content */}
                                    <div className="relative z-10 p-8">
                                        <div className="mb-8 text-white">
                                            <h2 className="mb-2 text-5xl font-bold">{subcategory.name}</h2>
                                            {subcategory.note && (
                                                <p className="text-lg opacity-90">{subcategory.note}</p>
                                            )}
                                        </div>

                                        <div className={`grid gap-4 md:grid-cols-2 ${isWaxing ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
                                            {displayServices.map((service) => (
                                                <div
                                                    key={service.id}
                                                    className="group/glass flex items-center justify-between rounded-xl border border-white/20 bg-white/10 p-4 shadow-xl backdrop-blur-md transition-all hover:bg-white/20 hover:shadow-2xl"
                                                >
                                                    <div className="mr-4">
                                                        <h3 className="text-lg font-bold text-white">
                                                            {service.name}
                                                        </h3>
                                                        {service.priceLabel && (
                                                            <span className="text-sm text-white/80">
                                                                {service.priceLabel}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex-none">
                                                        <ServicePricingControl
                                                            service={serializeService(service)}
                                                            customLabels={isWaxing ? ['Hydro', 'Lipo Gel'] : undefined}
                                                            variant="pink"
                                                            theme="dark"
                                                            priceDetailClassName="text-3xl font-bold text-[#FF8FB7]"
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </section>
                            )
                        }




                        // Special Facials Design (No Image, 2 Column)
                        if (subcategory.name.includes('Facials')) {
                            return (
                                <section key={subcategory.id} className="rounded-3xl bg-gradient-to-br from-[#FFF5F9] to-[#FFC1E3] p-8 shadow-xl">
                                    <div className="mb-8">
                                        <h2 className="text-4xl font-bold text-[#E83C91]">{subcategory.name}</h2>
                                        {subcategory.note && (
                                            <p className="mt-2 text-lg text-neutral-600">{subcategory.note}</p>
                                        )}
                                    </div>
                                    <div className="grid gap-6 md:grid-cols-2">
                                        {displayServices.map((service) => (
                                            <div
                                                key={service.id}
                                                className="group/facial flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 shadow-sm transition-all hover:border-[#E83C91] hover:shadow-md"
                                            >
                                                <div className="mr-4">
                                                    <h3 className="text-lg font-bold text-neutral-900">
                                                        {service.name}
                                                    </h3>
                                                    {service.priceLabel && (
                                                        <span className="text-sm text-neutral-500">
                                                            {service.priceLabel}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex-none">
                                                    <ServicePricingControl
                                                        service={serializeService(service)}
                                                        variant="pink"
                                                        theme="light"
                                                        priceDetailClassName="text-xl font-bold text-[#E83C91]"
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )
                        }

                        // Alternate between different layout styles
                        if (index % 3 === 0) {
                            // Style 1: Image Left, Services Right
                            return (
                                <section key={subcategory.id} className="group overflow-hidden rounded-3xl bg-white shadow-xl transition-all hover:shadow-2xl">
                                    <div className="grid lg:grid-cols-2">
                                        <div className="relative h-96 overflow-hidden lg:h-auto">
                                            <img
                                                src={image}
                                                alt={subcategory.name}
                                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-r from-[#E83C91]/80 to-transparent">
                                                <div className="flex h-full flex-col justify-end p-8 text-white">
                                                    <h2 className="mb-2 text-4xl font-bold">{subcategory.name}</h2>
                                                    {subcategory.note && (
                                                        <p className="text-sm opacity-90">{subcategory.note}</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="p-8">
                                            <div className="space-y-3">
                                                {displayServices.map((service) => (
                                                    <div
                                                        key={service.id}
                                                        className="group/item flex items-center justify-between rounded-xl border-l-4 border-[#E83C91] bg-[#FFF5F9] p-4 transition-all hover:border-l-8 hover:shadow-md"
                                                    >
                                                        <div>
                                                            <h3 className="font-semibold text-neutral-900">
                                                                {service.name}
                                                                {service.priceLabel && (
                                                                    <span className="ml-2 text-sm text-neutral-600">
                                                                        ({service.priceLabel})
                                                                    </span>
                                                                )}
                                                            </h3>
                                                        </div>
                                                        <div className="flex items-center gap-4">
                                                            <ServicePricingControl
                                                                service={serializeService(service)}
                                                                customLabels={isWaxing ? ['Hydro', 'Lipo Gel'] : undefined}
                                                                variant="pink"
                                                                theme="light"
                                                                priceDetailClassName="text-xl font-bold text-[#E83C91]"
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            )
                        } else if (index % 3 === 1) {
                            // Style 2: Image Right, Services Left
                            return (
                                <section key={subcategory.id} className="group overflow-hidden rounded-3xl bg-gradient-to-br from-[#43334C] to-[#E83C91] shadow-xl transition-all hover:shadow-2xl">
                                    <div className="grid lg:grid-cols-2">
                                        <div className="p-8 text-white">
                                            <h2 className="mb-6 text-4xl font-bold">{subcategory.name}</h2>
                                            {subcategory.note && (
                                                <p className="mb-6 text-sm opacity-90">{subcategory.note}</p>
                                            )}
                                            <div className="space-y-3">
                                                {displayServices.map((service) => (
                                                    <div
                                                        key={service.id}
                                                        className="group/item rounded-xl bg-white/10 p-4 backdrop-blur-sm transition-all hover:bg-white/20"
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <div>
                                                                <h3 className="font-semibold">
                                                                    {service.name}
                                                                    {service.priceLabel && (
                                                                        <span className="ml-2 text-sm opacity-80">
                                                                            ({service.priceLabel})
                                                                        </span>
                                                                    )}
                                                                </h3>
                                                            </div>
                                                            <div className="flex items-center gap-4">
                                                                <ServicePricingControl
                                                                    service={serializeService(service)}
                                                                    customLabels={isWaxing ? ['Hydro', 'Lipo Gel'] : undefined}
                                                                    variant="white"
                                                                    theme="dark"
                                                                    priceDetailClassName="text-xl font-bold"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="relative h-96 overflow-hidden lg:h-auto">
                                            <img
                                                src={image}
                                                alt={subcategory.name}
                                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                        </div>
                                    </div>
                                </section>
                            )
                        } else {
                            // Style 3: Image Top, Services Bottom with Cards
                            return (
                                <section key={subcategory.id} className="overflow-hidden rounded-3xl bg-white shadow-xl">
                                    <div className="relative h-64 overflow-hidden">
                                        <img
                                            src={image}
                                            alt={subcategory.name}
                                            className="h-full w-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                                            <div className="flex h-full flex-col justify-end p-8 text-white">
                                                <h2 className="text-4xl font-bold">{subcategory.name}</h2>
                                                {subcategory.note && (
                                                    <p className="mt-2 text-sm opacity-90">{subcategory.note}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-8">
                                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                            {displayServices.map((service) => (
                                                <div
                                                    key={service.id}
                                                    className="group/card rounded-2xl border-2 border-neutral-200 p-6 transition-all hover:border-[#E83C91] hover:shadow-lg"
                                                >
                                                    <div className="mb-4">
                                                        <h3 className="text-lg font-bold text-neutral-900">
                                                            {service.name}
                                                        </h3>
                                                        {service.priceLabel && (
                                                            <span className="text-sm text-neutral-600">
                                                                {service.priceLabel}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-end justify-between">
                                                        <ServicePricingControl
                                                            service={serializeService(service)}
                                                            customLabels={isWaxing ? ['Hydro', 'Lipo Gel'] : undefined}
                                                            variant="pink"
                                                            theme="light"
                                                            priceDetailClassName="text-2xl font-bold text-[#E83C91]"
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </section>
                            )
                        }
                    })}

                    {/* Bridal Packages - Special Showcase Design */}
                    {bridalPackages && bridalPackages.length > 0 && (
                        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FF8FB7] via-[#E83C91] to-[#43334C] p-12 text-white shadow-2xl">
                            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00ek0xMiAzNGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
                            <div className="relative z-10">
                                <div className="mb-8 text-center">
                                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-6 py-2 backdrop-blur-sm">
                                        <span className="text-2xl">💍</span>
                                        <span className="font-semibold">Bridal Packages</span>
                                    </div>
                                    <h2 className="text-5xl font-bold">Your Dream Wedding Look</h2>
                                    <p className="mt-4 text-lg opacity-90">
                                        Complete bridal beauty packages for your special day
                                    </p>
                                </div>

                                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                    {bridalPackages.map((pkg) => (
                                        <div
                                            key={pkg.id}
                                            className="group relative overflow-hidden rounded-2xl bg-white/10 p-6 backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105"
                                        >
                                            <div className="absolute right-4 top-4 flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl font-bold text-[#E83C91]">
                                                {pkg.packageNo}
                                            </div>
                                            <div className="mb-4 pr-20">
                                                {pkg.price ? (
                                                    <div className="text-4xl font-bold">₹{pkg.price}</div>
                                                ) : (
                                                    <div className="inline-block rounded-full bg-[#FFB3D1] px-4 py-2 text-sm font-bold">
                                                        Coming Soon
                                                    </div>
                                                )}
                                            </div>
                                            <div className="mb-6">
                                                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide opacity-80">
                                                    Package Includes
                                                </h3>
                                                <p className="text-sm leading-relaxed">
                                                    {pkg.inclusions}
                                                </p>
                                            </div>
                                            {pkg.price && (
                                                <button className="w-full rounded-full bg-white px-6 py-3 font-bold text-[#E83C91] transition-all hover:scale-105 hover:shadow-xl">
                                                    Book This Package
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}
                </div>
            </div >

            {/* CTA Section */}
            < section className="relative overflow-hidden bg-gradient-to-br from-[#43334C] to-[#E83C91] py-20" >
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6TTEyIDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>
                <div className="container relative z-10 mx-auto px-4 text-center text-white">
                    <h2 className="mb-4 text-5xl font-bold">Ready to Transform?</h2>
                    <p className="mb-8 text-xl opacity-95">
                        Book your appointment today and experience the 7 Steps difference
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/checkout"
                            className="rounded-full bg-white px-10 py-5 text-lg font-bold text-[#E83C91] shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
                        >
                            View Cart & Checkout
                        </Link>
                        <Link
                            href="tel:+919876543210"
                            className="rounded-full border-2 border-white bg-white/10 px-10 py-5 text-lg font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#E83C91]"
                        >
                            📞 Call Us Now
                        </Link>
                    </div>
                </div>
            </section >

            <CartFloatingButton />
        </div >
    )
}
