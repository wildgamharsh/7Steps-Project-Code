import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Seeding simple data...')

    // 1. Clean up
    await prisma.appointment.deleteMany()
    await prisma.booking.deleteMany()
    await prisma.service.deleteMany()
    await prisma.serviceSubcategory.deleteMany()
    await prisma.serviceCategory.deleteMany()

    // 2. Create Categories
    const catSalon = await prisma.serviceCategory.create({
        data: { name: 'Salon & Spa', slug: 'salon-spa', image: '/assets/image/services/hair2.webp' }
    })

    const catLaser = await prisma.serviceCategory.create({
        data: { name: 'Laser Clinic', slug: 'laser-clinic', image: '/assets/image/services/laser-2.jpg' }
    })

    // 3. Create Subcategories
    const subHair = await prisma.serviceSubcategory.create({
        data: {
            name: 'Hair Services',
            slug: 'hair-services',
            categoryId: catSalon.id
        }
    })

    // 4. Create Services
    await prisma.service.create({
        data: {
            name: 'Hair Cut (Ladies)',
            price: 500,
            duration: 30,
            subcategoryId: subHair.id,
            description: 'Professional hair cut with wash and styling',
            active: true
        }
    })

    await prisma.service.create({
        data: {
            name: 'Hair Spa',
            price: 1200,
            duration: 60,
            subcategoryId: subHair.id,
            description: 'Nourishing hair spa treatment',
            active: true
        }
    })

    const subLaser = await prisma.serviceSubcategory.create({
        data: {
            name: 'Laser Hair Removal',
            slug: 'laser-hair-removal',
            categoryId: catLaser.id
        }
    })

    await prisma.service.create({
        data: {
            name: 'Upper Lip Laser',
            price: 1500,
            duration: 20,
            subcategoryId: subLaser.id,
            active: true
        }
    })

    console.log('✅ Simple seed completed!')
}

main()
    .catch(e => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
