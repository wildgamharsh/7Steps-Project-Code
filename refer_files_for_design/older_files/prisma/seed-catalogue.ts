import { PrismaClient } from '@prisma/client'
import * as fs from 'fs'
import * as path from 'path'

const prisma = new PrismaClient()

// 1. Define Categories to create
const MASTER_CATEGORIES = [
  { name: 'Salon & Spa', slug: 'salon-spa', image: '/assets/image/services/hair2.webp' },
  { name: 'Laser Clinic', slug: 'laser-clinic', image: '/assets/image/services/laser-2.jpg' },
  { name: 'Nutrition', slug: 'nutrition', image: '/assets/image/services/fitness-2.webp' }
]

// Map existing seed keys to SLUGS
const categorySlugMap: Record<string, string> = {
  'Threading': 'salon-spa',
  'Bleach': 'salon-spa',
  'Cleanup': 'salon-spa',
  'Facials': 'salon-spa',
  'Waxing (Hydro / Gel)': 'salon-spa',
  'Manicure': 'salon-spa',
  'Pedicure': 'salon-spa',
  'Hair Services': 'salon-spa',
  'Hair Cut': 'salon-spa',
  'Hair Spa': 'salon-spa',
  'Hair Chemical Services': 'salon-spa',
  'Body & Body Spa': 'salon-spa',
  'Nail Services': 'salon-spa',
  'Makeup Services': 'salon-spa',
  'Sapphire Laser': 'laser-clinic',
  'Bridal Packages': 'salon-spa'
}

async function main() {
  console.log('🌱 Seeding catalogue data...')

  // 1. Create Master Categories
  console.log('Creating master categories...')
  const categoryIdMap: Record<string, string> = {}

  for (const cat of MASTER_CATEGORIES) {
    const upserted = await prisma.serviceCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        image: cat.image
      }
    })
    categoryIdMap[cat.slug] = upserted.id
  }

  // Read catalogue.json
  // Read catalogue.json
  // Assuming script is run from project root (seven-steps-web)
  // and catalogue.json is in parent folder
  const cataloguePath = path.join(process.cwd(), '..', 'catalogue.json')

  if (!fs.existsSync(cataloguePath)) {
    console.error(`❌ catalogue.json not found at ${cataloguePath}`)
    console.log(`Current directory: ${process.cwd()}`)
    return
  }

  let finalCataloguePath = cataloguePath

  const catalogueData = JSON.parse(fs.readFileSync(finalCataloguePath, 'utf-8'))

  // Clear existing sub-data
  console.log('Clearing existing services/subcategories...')
  await prisma.appointment.deleteMany()
  await prisma.bridalPackage.deleteMany()
  await prisma.course.deleteMany()
  await prisma.service.deleteMany()
  await prisma.serviceSubcategory.deleteMany()

  let serviceCount = 0
  let courseCount = 0
  let packageCount = 0

  for (const category of catalogueData.categories) {
    const categoryName = category.name

    // Handle Courses
    if (categoryName === 'Courses') {
      for (let i = 0; i < category.items.length; i++) {
        const course = category.items[i]
        await prisma.course.create({
          data: {
            name: course.course_name,
            duration: course.duration || null,
            price: Number(course.price) || 0,
            displayOrder: i,
            active: true
          }
        })
        courseCount++
      }
      continue
    }

    // Handle Bridal Packages
    if (categoryName === 'Bridal Packages') {
      for (let i = 0; i < category.items.length; i++) {
        const pkg = category.items[i]
        await prisma.bridalPackage.create({
          data: {
            packageNo: pkg.package_no,
            inclusions: pkg.inclusions,
            price: Number(pkg.price) || 0,
            displayOrder: i,
            active: true
          }
        })
        packageCount++
      }
      continue
    }

    // Identify Parent Category
    const parentSlug = categorySlugMap[categoryName] || 'salon-spa'
    const parentId = categoryIdMap[parentSlug]

    console.log(`Processing ${categoryName} -> Parent: ${parentSlug} (${parentId})`)

    if (!parentId) {
      console.warn(`Parent ID not found for ${parentSlug}`)
    }

    // Create subcategory
    const subcategory = await prisma.serviceSubcategory.create({
      data: {
        name: categoryName,
        slug: categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        categoryId: parentId,
        note: category.note || null,
        displayOrder: 0, // Todo: track order
        active: true
      }
    })

    console.log(`Created subcategory: ${subcategory.name} with ${category.items.length} items`)

    // Import services
    for (let i = 0; i < category.items.length; i++) {
      const item = category.items[i]

      // Waxing variants
      if (categoryName === 'Waxing (Hydro / Gel)') {
        if (item.price_hydro !== null) {
          await prisma.service.create({
            data: {
              name: item.service,
              subcategoryId: subcategory.id,
              price: parseFloat(item.price_hydro),
              priceLabel: 'Hydro',
              duration: 30,
              active: true
            }
          })
        }
        if (item.price_lipo_gel !== null) {
          await prisma.service.create({
            data: {
              name: item.service,
              subcategoryId: subcategory.id,
              price: parseFloat(item.price_lipo_gel),
              priceLabel: 'Lipo Gel',
              duration: 30,
              active: true
            }
          })
        }
      }
      // Sapphire Laser
      else if (categoryName === 'Sapphire Laser') {
        await prisma.service.create({
          data: {
            name: item.area,
            subcategoryId: subcategory.id,
            price: parseFloat(item.price),
            duration: 45,
            active: true
          }
        })
      }
      // Standard
      else {
        const name = item.service
        const priceStr = String(item.price)
        let price = 0
        let priceRange = null

        if (priceStr.includes('/')) {
          priceRange = priceStr
          price = parseFloat(priceStr.split('/')[0])
        } else if (priceStr.includes('onwards')) {
          priceRange = priceStr
          price = parseFloat(priceStr.replace(/[^0-9.]/g, ''))
        } else {
          price = parseFloat(priceStr.replace(/[^0-9.]/g, ''))
        }

        if (isNaN(price)) price = 0

        await prisma.service.create({
          data: {
            name,
            subcategoryId: subcategory.id,
            price,
            priceRange,
            duration: 30,
            active: true
          }
        })
      }
      serviceCount++
    }
  }

  console.log(`\n✅ Seeding complete: ${serviceCount} services, ${courseCount} courses, ${packageCount} packages.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
