import { PrismaClient } from '@prisma/client';
import { defaultProducts } from './products.mjs';

const prisma = new PrismaClient();

async function main() {
  console.log("Starting migration...");
  let count = 0;
  for (const product of defaultProducts) {
    const dbProduct = await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        id: product.id,
        slug: product.slug,
        name: product.name,
        enName: product.enName || "",
        category: product.category,
        categoryAr: product.categoryAr,
        price: product.price,
        image: product.image,
        description: product.description,
        enDescription: product.enDescription || "",
        images: JSON.stringify(product.images || []),
        material: product.material || "غير محدد",
        sizes: JSON.stringify(product.sizes || []),
        colors: JSON.stringify(product.colors || []),
        stock: product.stock || 10,
        featured: product.featured || false
      }
    });
    count++;
    console.log(`Migrated: ${dbProduct.name}`);
  }
  console.log(`Migration completed successfully! Migrated ${count} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
