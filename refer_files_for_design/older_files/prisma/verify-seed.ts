import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const serviceCount = await prisma.service.count()
    const categoryCount = await prisma.serviceCategory.count()
    console.log(`Services: ${serviceCount}`)
    console.log(`Categories: ${categoryCount}`)
}

main()
    .catch(console.error)
    .finally(async () => await prisma.$disconnect())
