const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
    const services = [
        {
            name: "Haircut & Styling",
            description: "Professional haircut tailored to your face shape and style.",
            duration: 60,
            price: 500,
            imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop",
            active: true
        },
        {
            name: "Laser Hair Removal",
            description: "Safe and effective laser treatment for smooth skin.",
            duration: 45,
            price: 2500,
            imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop",
            active: true
        },
        {
            name: "Full Body Massage",
            description: "Relaxing deep tissue massage to relieve stress.",
            duration: 90,
            price: 3000,
            imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop",
            active: true
        },
        {
            name: "HydraFacial",
            description: "Rejuvenating facial treatment for glowing skin.",
            duration: 60,
            price: 4000,
            imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop",
            active: true
        }
    ]

    console.log('Start seeding...')
    for (const service of services) {
        const result = await prisma.service.create({
            data: service,
        })
        console.log(`Created service with id: ${result.id}`)
    }
    console.log('Seeding finished.')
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
