import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function main() {
    const cataloguePath = path.join(process.cwd(), 'catalogue.json');
    const catalogueData = fs.readFileSync(cataloguePath, 'utf-8');
    const { categories } = JSON.parse(catalogueData);

    console.log('Started seeding...');

    // Create a default Main Category to hold subcategories
    const mainCategory = await prisma.serviceCategory.upsert({
        where: { name: 'Main Catalogue' },
        update: {},
        create: { name: 'Main Catalogue' },
    });

    let orderCounter = 0;

    for (const cat of categories) {
        orderCounter++;

        if (cat.name === 'Courses') {
            for (const item of cat.items) {
                await prisma.course.create({
                    data: {
                        name: item.course_name,
                        duration: item.duration,
                        price: item.price,
                        displayOrder: orderCounter, // Just using category order for now, or could incr per item
                    },
                });
            }
            console.log('Seeded Courses');
            continue;
        }

        if (cat.name === 'Bridal Packages') {
            for (const item of cat.items) {
                await prisma.bridalPackage.create({
                    data: {
                        packageNo: item.package_no,
                        inclusions: item.inclusions,
                        price: item.price,
                        displayOrder: orderCounter,
                    },
                });
            }
            console.log('Seeded Bridal Packages');
            continue;
        }

        // Regular Service Categories -> Map to ServiceSubcategory
        const subcategory = await prisma.serviceSubcategory.create({
            data: {
                name: cat.name,
                categoryId: mainCategory.id,
                displayOrder: orderCounter,
                active: true,
            },
        });

        let itemOrder = 0;
        for (const item of cat.items) {
            itemOrder++;
            const serviceName = item.service || item.area;

            let price = item.price;
            if (!price && (item.price_lipo_gel || item.price_hydro)) {
                price = `Hydro: ${item.price_hydro || 'N/A'}, Lipo Gel: ${item.price_lipo_gel || 'N/A'}`;
            }

            if (serviceName) {
                await prisma.service.create({
                    data: {
                        name: serviceName,
                        price: price || 'On Request',
                        subcategoryId: subcategory.id,
                        description: item.note || undefined,
                        displayOrder: itemOrder,
                        active: true,
                    },
                });
            }
        }
        console.log(`Seeded Subcategory: ${cat.name}`);
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
