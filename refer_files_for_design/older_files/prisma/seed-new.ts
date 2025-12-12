
import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

const prisma = new PrismaClient()

// Helper to parse price string into Decimal and Label
function parsePrice(priceStr: string | null | undefined): { price: number, label: string | null } {
    if (!priceStr) return { price: 0, label: null }

    // Clean string
    const cleanStr = priceStr.toString().trim()

    // Extract first number found
    const match = cleanStr.match(/(\d+)/)
    const basePrice = match ? parseInt(match[0]) : 0

    return {
        price: basePrice,
        label: cleanStr // Keep original string as label (e.g., "200 onwards")
    }
}

async function main() {
    console.log('🌱 Starting sophisticated seeding...')

    // 1. Clean Database
    await prisma.appointment.deleteMany()
    await prisma.booking.deleteMany()
    await prisma.payment.deleteMany()
    await prisma.service.deleteMany()
    await prisma.serviceSubcategory.deleteMany()
    await prisma.course.deleteMany()
    await prisma.bridalPackage.deleteMany()

    console.log('🧹 Database cleaned.')

    // 2. Read Catalogue JSON
    const cataloguePath = path.join(process.cwd(), '../catalogue.json')
    const rawData = fs.readFileSync(cataloguePath, 'utf-8')
    const catalogue = JSON.parse(rawData)

    // 3. Process Categories
    for (const cat of catalogue.categories) {
        console.log(`Processing category: ${cat.name}`)

        // Handle Special Categories first
        if (cat.name === 'Courses') {
            for (const item of cat.items) {
                await prisma.course.create({
                    data: {
                        name: item.course_name,
                        duration: item.duration,
                        price: item.price,
                        active: true
                    }
                })
            }
            continue
        }

        if (cat.name === 'Bridal Packages') {
            for (const item of cat.items) {
                await prisma.bridalPackage.create({
                    data: {
                        packageNo: item.package_no,
                        inclusions: item.inclusions,
                        price: item.price,
                        active: true
                    }
                })
            }
            continue
        }

        // Standard Services (including Laser/Waxing variants)
        // Create Subcategory container
        const subcategory = await prisma.serviceSubcategory.create({
            data: {
                name: cat.name,
                category: "SALON_SPA", // Defaulting to generic string for now
                active: true,
                note: cat.note || null
            }
        })

        // Process Items
        for (const item of cat.items) {

            // CASE 1: Waxing (Hydro / Gel) - Split into two services
            if (cat.name.includes('Waxing') && (item.price_hydro !== undefined || item.price_lipo_gel !== undefined)) {

                // Hydro Variant
                if (item.price_hydro) {
                    const { price, label } = parsePrice(item.price_hydro)
                    await prisma.service.create({
                        data: {
                            name: `${item.service} (Hydro)`,
                            category: cat.name,
                            subcategoryId: subcategory.id,
                            price: price,
                            priceLabel: label === price.toString() ? null : label,
                            priceRange: label === price.toString() ? null : label,
                            active: true
                        }
                    })
                }

                // Lipo Gel Variant
                if (item.price_lipo_gel) {
                    const { price, label } = parsePrice(item.price_lipo_gel)
                    await prisma.service.create({
                        data: {
                            name: `${item.service} (Lipo Gel)`,
                            category: cat.name,
                            subcategoryId: subcategory.id,
                            price: price,
                            priceLabel: label === price.toString() ? null : label,
                            priceRange: label === price.toString() ? null : label,
                            active: true
                        }
                    })
                }
                continue
            }

            // CASE 2: Laser (uses 'area' instead of 'service')
            if (cat.name.includes('Laser')) {
                const { price, label } = parsePrice(item.price)
                await prisma.service.create({
                    data: {
                        name: item.area, // Use 'area' as name
                        category: cat.name,
                        subcategoryId: subcategory.id,
                        price: price,
                        priceLabel: label === price.toString() ? null : label,
                        priceRange: label === price.toString() ? null : label,
                        active: true
                    }
                })
                continue
            }

            // CASE 3: Standard Service
            const { price, label } = parsePrice(item.price)
            await prisma.service.create({
                data: {
                    name: item.service,
                    category: cat.name,
                    subcategoryId: subcategory.id,
                    price: price,
                    priceLabel: label === price.toString() ? null : label,
                    priceRange: label === price.toString() ? null : label,
                    active: true
                }
            })
        }
    }

    console.log('✅ Seeding completed successfully!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
