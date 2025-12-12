
import { PrismaClient, ServiceCategory } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const services = [
        // Salon & Spa
        {
            name: 'Nail Art',
            description: 'Creative and artistic nail designs.',
            price: 500,
            duration: 45,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80'
        },
        {
            name: 'Waxing (Full Body)',
            description: 'Smooth and silky skin with our gentle waxing services.',
            price: 1500,
            duration: 60,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80'
        },
        {
            name: 'Threading',
            description: 'Precise hair removal for eyebrows and face.',
            price: 100,
            duration: 15,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80'
        },
        {
            name: 'Bleach',
            description: 'Skin brightening and hair lightening treatment.',
            price: 400,
            duration: 30,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80'
        },
        {
            name: 'Upper Body Massage',
            description: 'Relaxing massage to relieve tension in back, shoulders, and neck.',
            price: 1200,
            duration: 45,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80'
        },
        {
            name: 'Bridal Makeup',
            description: 'Complete bridal makeover for your special day.',
            price: 15000,
            duration: 180,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80'
        },
        {
            name: 'HD Makeup',
            description: 'High-definition makeup for a flawless, camera-ready look.',
            price: 5000,
            duration: 90,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80'
        },
        {
            name: 'Keratin Treatment',
            description: 'Smooth, shiny, and frizz-free hair treatment.',
            price: 4000,
            duration: 120,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80'
        },
        {
            name: 'Hair Styling',
            description: 'Professional hair styling for any occasion.',
            price: 800,
            duration: 45,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80'
        },
        {
            name: 'Hair Setting',
            description: 'Long-lasting hair setting and blow dry.',
            price: 500,
            duration: 30,
            category: ServiceCategory.SALON_SPA,
            imageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80'
        },

        // Laser Clinic
        {
            name: 'Permanent Laser Hair Removal',
            description: 'Safe and effective permanent hair reduction.',
            price: 3000,
            duration: 60,
            category: ServiceCategory.LASER_CLINIC,
            imageUrl: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80'
        },
        {
            name: 'Acne Treatment',
            description: 'Advanced laser treatment for active acne and scars.',
            price: 2500,
            duration: 45,
            category: ServiceCategory.LASER_CLINIC,
            imageUrl: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80'
        },
        {
            name: 'Pigmentation Treatment',
            description: 'Laser therapy for dark spots and uneven skin tone.',
            price: 2500,
            duration: 45,
            category: ServiceCategory.LASER_CLINIC,
            imageUrl: 'https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&q=80'
        },

        // Health & Nutrition Club
        {
            name: 'Weight Gain Programme',
            description: 'Personalized diet and exercise plan for healthy weight gain.',
            price: 2000,
            duration: 60,
            category: ServiceCategory.NUTRITION_CLUB,
            imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80'
        },
        {
            name: 'Weight Loss Programme',
            description: 'Comprehensive weight loss strategy with meal plans.',
            price: 2000,
            duration: 60,
            category: ServiceCategory.NUTRITION_CLUB,
            imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80'
        },
        {
            name: 'Weight Management Programme',
            description: 'Long-term lifestyle coaching for maintaining healthy weight.',
            price: 1500,
            duration: 60,
            category: ServiceCategory.NUTRITION_CLUB,
            imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80'
        }
    ]

    for (const service of services) {
        // Upsert to avoid duplicates if run multiple times
        // We'll use name as a pseudo-unique key for this seed script
        const existing = await prisma.service.findFirst({
            where: { name: service.name }
        })

        if (existing) {
            await prisma.service.update({
                where: { id: existing.id },
                data: service
            })
        } else {
            await prisma.service.create({
                data: service
            })
        }
    }

    console.log('Seeding completed.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
