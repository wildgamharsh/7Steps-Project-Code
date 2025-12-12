'use client'

import { useState, useMemo } from 'react'
import { ServicePricingControl } from '@/components/services/ServicePricingControl'
import { Search } from 'lucide-react'

// Copy of helper functions and data from page.tsx
// Copy of helper functions and data from page.tsx
function serializeService(service: any) {
    return {
        ...service,
        price: Number(service.price),
        // createdAt and updatedAt are ALREADY strings from the parent page component mapping
        // created at page.tsx line ~10. So we do NOT call toISOString() here.
    }
}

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
                id: hydro.id,
                priceRange: `${hydro.price}/${lipo.price}`,
                price: hydro.price,
                priceLabel: null,
                name: hydro.name
            };
        }
        return variants[0];
    });
}

const SERVICE_DESCRIPTIONS: Record<string, string> = {
    // Hair Services
    'Hair Cut': 'Expert styling tailored to your face shape and hair texture.',
    'Hair Wash': 'Refreshing cleanse with premium professional shampoos.',
    'Blow Dry': 'Voluminous, smooth finish for a salon-perfect look.',
    'Hair Spa': 'Deep conditioning treatment to restore shine and health.',
    'Root Touch up': 'Seamless coverage for regrowth, matching your color perfectly.',
    'Global Colour': 'Full head color transformation using ammonia-free products.',
    'Fashion Streak (Per Streak)': 'Add a pop of vibrant color to define your style.',
    'Cysteine': 'Smoothing treatment to reduce frizz and add shine.',
    'Rebonding / Smoothening': 'Permanent straightening for sleek, manageable hair.',
    'Hair Botox': 'Anti-aging treatment to repair damaged styling.',
    'Botox': "Anti-aging hair treatment to repair and rejuvenate damaged strands.",
    'Keratin': 'Protein-rich treatment for long-lasting smoothness.',
    'Nanoplastia': 'Organic restorative treatment for straighter, healthier hair.',

    // Threading
    'Eyebrow': 'Precision shaping for perfectly defined arches.',
    'Upper Lips': 'Gentle hair removal for a smooth upper lip area.',
    'Forehead': 'Clean up your hairline and forehead for a polished look.',
    'Chin': 'Quick and effective removal of unwanted chin hair.',
    'Full Face': 'Complete facial hair removal for smooth, glowing skin.',
    'Sidelocks': 'Tidy up sideburns for a neat appearance.',

    // Facials
    'Fruit Cleanup': 'Natural exfoliation using fresh fruit extracts.',
    'Anti-Tan Cleanup': 'Remove tan and brighten skin tone instantly.',
    'O3+ Cleanup': 'Advanced brightening and whitening treatment.',
    'Fruit Facial': 'Vitamin-rich facial for a healthy, natural glow.',
    'Anti-Tan Facial': 'Deep tan removal and skin tone correction.',
    'Skin Tightening Facial': 'Firming treatment to reduce fine lines.',
    'Gold Facial': 'Luxurious radiance aimed at mature or dull skin.',
    'Bridal Facial': 'The ultimate glow package for your special day.',
    'O3+ Facial': 'Professional whitening and brightening therapy.',
    'Lotus Facial': 'Holistic botanical care for radiant skin.',
    'Raaga Facial': 'Herbal infused therapy for skin rejuvenation.',
    'Hydra Facial': 'Deep hydration and pore extraction technology.',

    // Bleach & Detan
    'Face Bleach': 'Instantly lighten facial hair to match skin tone.',
    'Face & Neck Bleach': 'Uniform brightening for face and neck.',
    'Full Body Bleach': 'Complete skin lightening treatment.',
    'Feet Bleach': 'Brighten and soften skin on your feet.',
    'Hand Bleach': 'Remove tan and lighten hair on arms/hands.',
    'Back Bleach': 'Even out skin tone on your back.',
    'Stomach Bleach': 'Gentle lightening for the abdominal area.',
    'Full Legs Bleach': 'Brightening treatment for legs.',
    'Face D-Tan': 'Tan removal without bleaching agents.',
    'Face & Neck D-Tan': 'Remove safe tan from face and neck areas.',
    'Full Arms D-Tan': 'Restore natural arm skin tone.',
    'Full Legs D-Tan': 'Remove stubborn tan from legs.',
    'Full Body D-Tan': 'Complete body exfoliation and tan removal.',

    // Waxing
    'Full Arms': 'Smooth, hair-free arms using premium wax.',
    'Half Legs': 'Effective hair removal for lower or upper legs.',
    'Full Legs': 'Silky smooth legs from clearer skin.',
    'Underarms': 'Hygienic and smooth underarm hair removal.',
    'Full Body': 'Full body waxing for total skin smoothness.',
    'Stomach': 'Gentle hair removal for the stomach area.',
    'Back': 'Clean back waxing for a confident look.',
    'Bikini Line': 'Tidy up the bikini area neatly.',
    'Brazilian': 'Complete hair removal for the bikini area.',

    // Manicure/Pedicure
    'Cut, File & Polish': 'Basic nail grooming and color application.',
    'Classic Manicure': 'Essential nail care including soak, shape, and polish.',
    'Classic Pedicure': 'Relaxing foot soak, scrub, and nail care.',
    'Spa Manicure': 'Indulgent hand treatment with massage and mask.',
    'Spa Pedicure': 'Premium foot care with exfoliation and massage.',
    'Ice Cream Manicure': 'Fun, moisturizing treat for your hands.',
    'Ice Cream Pedicure': 'Cooling and hydrating foot therapy.',
    'Crystal Manicure': 'Exfoliating treatment for glowing hands.',
    'Crystal Pedicure': 'Deep cleansing foot spa with crystal salts.',

    // Nails
    'Gel Polish': 'Long-lasting, chip-resistant shine.',
    'Nail Art': 'Creative designs to express your style.',
    'Extensions (Gel/Acrylic)': 'Add length and strength to your nails.',
    'Overlay': 'Strengthen natural nails with a protective layer.',
    'Refill': 'Maintain your extensions with a timely fill.',
    'Removal': 'Safe and gentle removal of gel or extensions.',

    // Body Spa
    'Body Polishing': 'Exfoliate dead skin for a smooth, glowing body.',
    'Body Massage (60 min)': 'Relaxing full body massage to relieve tension.',
    'Back Massage (30 min)': 'Focused relief for back pain and stress.',
    'Head Massage': 'Soothing scalp massage to reduce stress.',
    'Leg Massage': 'Relieve tired muscles and improve circulation.',

    // Makeup
    'Basic Makeup': 'Light, natural look for day events.',
    'Party Makeup': 'Glamorous look perfect for evening occasions.',
    'Bridal Makeup': 'Flawless, high-definition makeup for your wedding.',
    'Engagement Makeup': 'Stunning look for your ring ceremony.',
    'Reception Makeup': 'Elegant and long-lasting reception look.',
    'Eye Makeup': 'Focus on defining and enhancing your eyes.',
}

function getServiceDescription(name: string, categoryName: string): string {
    if (SERVICE_DESCRIPTIONS[name]) return SERVICE_DESCRIPTIONS[name];
    const normalized = name.trim();
    if (SERVICE_DESCRIPTIONS[normalized]) return SERVICE_DESCRIPTIONS[normalized];

    const catLower = categoryName.toLowerCase();

    if (catLower.includes('hair')) return 'Professional hair care service by expert stylists.';
    if (catLower.includes('facial') || catLower.includes('cleanup')) return 'Rejuvenating skin treatment for a healthy glow.';
    if (catLower.includes('wax')) return 'Smooth and gentle hair removal service.';
    if (catLower.includes('manicure')) return 'Pampering treatment for your hands and nails.';
    if (catLower.includes('pedicure')) return 'Relaxing treatment for your feet and toes.';
    if (catLower.includes('nail')) return 'Premium nail care and styling.';
    if (catLower.includes('massage') || catLower.includes('spa')) return 'Relaxing therapy to melt away stress.';
    if (catLower.includes('makeup')) return 'Professional makeup styling for your special look.';
    if (catLower.includes('laser')) return 'Advanced laser treatment for lasting results.';
    if (catLower.includes('thread')) return 'Precise hair removal for a clean look.';

    return 'Premium beauty service tailored for you.';
}

export function ServiceSearchLayer({ subcategories }: { subcategories: any[] }) {
    const [searchQuery, setSearchQuery] = useState('')

    // Filter Logic
    const filteredSubcategories = useMemo(() => {
        if (!searchQuery.trim()) return subcategories

        const query = searchQuery.toLowerCase().trim()

        return subcategories.map(sub => {
            // Apply merging logic FIRST so we search against the "final" displayed names
            const isWaxing = sub.name === 'Waxing (Hydro / Gel)'
            const displayServices = isWaxing ? mergeWaxingServices(sub.services) : sub.services

            // Filter services
            const matchingServices = displayServices.filter((s: any) =>
                s.name.toLowerCase().includes(query)
            )

            // If category matches, should we show ALL? Lets stick to showing matches only to reduce noise,
            // UNLESS the category matches and NO services match, then maybe show all?
            // Current Plan: Use simple "filter services" approach.
            // If category NAME matches, we could include all services.

            const categoryMatches = sub.name.toLowerCase().includes(query)

            if (categoryMatches) {
                // If category name matches, show all services (filtered? or all? Let's show all for context)
                return { ...sub, services: displayServices }
            }

            // Otherwise return only matching services
            return {
                ...sub,
                services: matchingServices
            }
        }).filter(sub => sub.services.length > 0) // Only keep categories with at least one matching service

    }, [subcategories, searchQuery])

    return (
        <div className="space-y-12">
            {/* Unified Header & Search Section */}
            <div className="flex flex-col items-center text-center space-y-6 mb-12">
                <div>
                    <h1 className="text-4xl font-bold text-[#43334C] mb-3">All Services</h1>
                    <p className="text-neutral-600 max-w-2xl mx-auto">
                        Browse our complete catalogue of premium beauty treatments.
                    </p>
                </div>

                <div className="w-full max-w-2xl relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 z-10">
                        <Search className="h-5 w-5 text-neutral-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search for a service (e.g., 'Facial', 'Waxing')..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="block w-full rounded-full border border-pink-200 bg-white py-4 pl-12 pr-6 text-neutral-900 shadow-md transition-all placeholder:text-neutral-400 focus:border-[#E83C91] focus:ring-2 focus:ring-[#E83C91]/20 hover:shadow-lg hover:border-pink-300"
                    />
                </div>
            </div>

            {/* Results */}
            <div className="space-y-16">
                {filteredSubcategories.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-xl text-neutral-500">No services found matching "{searchQuery}"</p>
                        <button
                            onClick={() => setSearchQuery('')}
                            className="mt-4 text-[#E83C91] hover:underline font-medium"
                        >
                            Clear search
                        </button>
                    </div>
                ) : (
                    filteredSubcategories.map((subcategory) => {
                        // Note: We already processed Waxing logic in the filter, 
                        // but we need to pass identifying info or handle it carefully.
                        // The 'services' array in filteredSubcategories already contains the MERGED services for waxing
                        // because we did map -> merge -> filter.
                        // So we don't need to call mergeWaxingServices again here.
                        // HOWEVER, the `key` might be issue if IDs are duplicates. `mergeWaxingServices` handles ID base.

                        const isWaxing = subcategory.name === 'Waxing (Hydro / Gel)'

                        return (
                            <section key={subcategory.id} className="scroll-mt-24">
                                <div className="mb-8 border-b border-pink-200 pb-4">
                                    <h2 className="text-3xl font-bold text-[#E83C91]">{subcategory.name}</h2>
                                    {subcategory.note && (
                                        <p className="mt-2 text-neutral-600">{subcategory.note}</p>
                                    )}
                                </div>

                                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    {subcategory.services.map((service: any) => (
                                        <div
                                            key={service.id}
                                            className="group flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-pink-200 border border-transparent"
                                        >
                                            <div>
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="text-lg font-bold text-neutral-900 group-hover:text-[#E83C91] transition-colors">
                                                        {service.name}
                                                    </h3>
                                                </div>

                                                <div className="mb-4">
                                                    <p className="text-sm text-neutral-500 line-clamp-2 min-h-[40px]">
                                                        {getServiceDescription(service.name, subcategory.name)}
                                                    </p>

                                                    {service.priceLabel && (
                                                        <span className="mt-2 inline-block bg-pink-50 text-pink-700 px-2 py-0.5 rounded text-xs font-medium">
                                                            {service.priceLabel}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="pt-4 border-t border-neutral-100 mt-auto flex items-end justify-between gap-4">
                                                <div className="flex-1">
                                                    <ServicePricingControl
                                                        service={serializeService(service)}
                                                        variant="pink"
                                                        theme="light"
                                                        priceDetailClassName="text-xl font-bold text-[#E83C91]"
                                                        customLabels={isWaxing ? ['Hydro', 'Lipo Gel'] : undefined}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )
                    })
                )}
            </div>
        </div>
    )
}
