import { PrismaClient, ServiceCategory } from '@prisma/client'
import * as fs from 'fs'
import * as path from 'path'

const prisma = new PrismaClient()

// Read catalogue.json
// Fixed path to be relative to CWD (root)
const cataloguePath = path.join(process.cwd(), 'catalogue.json')
const catalogueData = JSON.parse(fs.readFileSync(cataloguePath, 'utf-8'))

// Category mapping
const categoryMap: Record<string, ServiceCategory> = {
    'Threading': 'SALON_SPA',
    'Bleach': 'SALON_SPA',
    'Cleanup': 'SALON_SPA',
    'Facials': 'SALON_SPA',
    'Waxing (Hydro / Gel)': 'SALON_SPA',
    'Manicure': 'SALON_SPA',
    'Pedicure': 'SALON_SPA',
    'Hair Services': 'SALON_SPA',
    'Hair Cut': 'SALON_SPA',
    'Hair Spa': 'SALON_SPA',
    'Hair Chemical Services': 'SALON_SPA',
    'Body & Body Spa': 'SALON_SPA',
    'Nail Services': 'SALON_SPA',
    'Makeup Services': 'SALON_SPA',
    'Sapphire Laser': 'LASER_CLINIC',
    'Bridal Packages': 'SALON_SPA'
}

async function main() {
    console.log('🌱 Seeding catalogue data...')

    // Clear existing data
    console.log('Clearing existing data...')
    try {
        // Optional: Clear appointments to prevent FK errors if needed
        // await prisma.appointment.deleteMany()
    } catch (e) {
        console.log('Skipping appointment cleanup')
    }
    await prisma.bridalPackage.deleteMany()
    await prisma.course.deleteMany()
    await prisma.service.deleteMany()
    await prisma.serviceSubcategory.deleteMany()

    let serviceCount = 0
    let courseCount = 0
    let packageCount = 0

    for (const category of catalogueData.categories) {
        const categoryName = category.name

        // Handle Courses separately
        if (categoryName === 'Courses') {
            console.log(`📚 Importing ${category.items.length} courses...`)

            for (let i = 0; i < category.items.length; i++) {
                const course = category.items[i]
                await prisma.course.create({
                    data: {
                        name: course.course_name,
                        duration: course.duration || null,
                        price: course.price,
                        highlights: [],
                        displayOrder: i,
                        active: true
                    }
                })
                courseCount++
            }
            continue
        }

        // Handle Bridal Packages separately
        if (categoryName === 'Bridal Packages') {
            console.log(`💍 Importing ${category.items.length} bridal packages...`)

            for (let i = 0; i < category.items.length; i++) {
                const pkg = category.items[i]
                await prisma.bridalPackage.create({
                    data: {
                        packageNo: pkg.package_no,
                        inclusions: pkg.inclusions,
                        price: pkg.price,
                        displayOrder: i,
                        active: true
                    }
                })
                packageCount++
            }
            continue
        }

        // Create subcategory
        const serviceCategory = categoryMap[categoryName] || 'SALON_SPA'
        console.log(`📁 Creating subcategory: ${categoryName}`)

        const subcategory = await prisma.serviceSubcategory.create({
            data: {
                name: categoryName,
                category: serviceCategory,
                note: category.note || null,
                displayOrder: Object.keys(categoryMap).indexOf(categoryName),
                active: true
            }
        })

        // Import services
        console.log(`  ➕ Importing ${category.items.length} services...`)

        for (let i = 0; i < category.items.length; i++) {
            const item = category.items[i]

            // Handle Waxing special case (Hydro / Gel variants)
            if (categoryName === 'Waxing (Hydro / Gel)') {
                // Create Hydro variant if price exists
                if (item.price_hydro !== null) {
                    await prisma.service.create({
                        data: {
                            name: item.service,
                            subcategoryId: subcategory.id,
                            category: serviceCategory,
                            price: parseFloat(item.price_hydro),
                            priceLabel: 'Hydro',
                            duration: 30,
                            displayOrder: i * 2,
                            active: true
                        }
                    })
                    serviceCount++
                }

                // Create Lipo Gel variant if price exists
                if (item.price_lipo_gel !== null) {
                    await prisma.service.create({
                        data: {
                            name: item.service,
                            subcategoryId: subcategory.id,
                            category: serviceCategory,
                            price: parseFloat(item.price_lipo_gel),
                            priceLabel: 'Lipo Gel',
                            duration: 30,
                            displayOrder: i * 2 + 1,
                            active: true
                        }
                    })
                    serviceCount++
                }
            }
            // Handle Sapphire Laser (uses 'area' instead of 'service')
            else if (categoryName === 'Sapphire Laser') {
                await prisma.service.create({
                    data: {
                        name: item.area,
                        subcategoryId: subcategory.id,
                        category: serviceCategory,
                        price: parseFloat(item.price),
                        duration: 45,
                        displayOrder: i,
                        active: true
                    }
                })
                serviceCount++
            }
            // Handle regular services
            else {
                const serviceName = item.service
                const priceStr = item.price

                // Check if price contains multiple values (e.g., "1200/1500/2000")
                if (priceStr && priceStr.includes('/')) {
                    // Store as price range
                    const prices = priceStr.split('/')
                    const minPrice = parseFloat(prices[0])

                    await prisma.service.create({
                        data: {
                            name: serviceName,
                            subcategoryId: subcategory.id,
                            category: serviceCategory,
                            price: minPrice,
                            priceRange: priceStr,
                            duration: 30,
                            displayOrder: i,
                            active: true
                        }
                    })
                } else {
                    // Extract numeric price (handle "onwards" cases)
                    const numericPrice = parseFloat(priceStr.replace(/[^0-9.]/g, ''))

                    await prisma.service.create({
                        data: {
                            name: serviceName,
                            subcategoryId: subcategory.id,
                            category: serviceCategory,
                            price: isNaN(numericPrice) ? 0 : numericPrice,
                            priceRange: priceStr.includes('onwards') ? priceStr : null,
                            duration: 30,
                            displayOrder: i,
                            active: true
                        }
                    })
                }
                serviceCount++
            }
        }
    }

    console.log('\n✅ Catalogue seeded successfully!')
    console.log(`📊 Summary:`)
    console.log(`   - ${serviceCount} services imported`)
    console.log(`   - ${courseCount} courses imported`)
    console.log(`   - ${packageCount} bridal packages imported`)
}

main()
    .catch((e) => {
        console.error('❌ Error seeding catalogue:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
