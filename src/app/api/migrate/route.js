import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { defaultProducts } from '@/data/products';

export async function GET() {
  try {
    const results = [];
    for (const product of defaultProducts) {
      const dbProduct = await prisma.product.upsert({
        where: { slug: product.slug },
        update: {},
        create: {
          id: product.id,
          slug: product.slug,
          name: product.name,
          enName: product.enName,
          category: product.category,
          categoryAr: product.categoryAr,
          price: product.price,
          image: product.image,
          description: product.description,
          enDescription: product.enDescription,
          images: JSON.stringify(product.images || []),
          material: product.material || "غير محدد",
          sizes: JSON.stringify(product.sizes || []),
          colors: JSON.stringify(product.colors || []),
          stock: product.stock || 10,
          featured: product.featured || false
        }
      });
      results.push(dbProduct);
    }
    return NextResponse.json({ message: 'Migration successful!', count: results.length });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
