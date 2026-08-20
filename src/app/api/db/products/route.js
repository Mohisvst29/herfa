import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Product from "@/models/Product";
import { defaultProducts } from "@/data/products";

export async function GET() {
  try {
    await connectToDatabase();
    let products = await Product.find({}).sort({ createdAt: -1 });
    
    // Seed initial products if MongoDB collection is empty
    if (products.length === 0) {
      const seeded = await Product.insertMany(defaultProducts);
      return NextResponse.json({ success: true, products: seeded, seeded: true });
    }

    return NextResponse.json({ success: true, products });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectToDatabase();
    const data = await req.json();
    
    if (Array.isArray(data)) {
      // Bulk sync
      await Product.deleteMany({});
      const created = await Product.insertMany(data);
      return NextResponse.json({ success: true, products: created });
    }

    const prodId = data.id || `prod-${Date.now()}`;
    const product = await Product.findOneAndUpdate(
      { id: prodId },
      { ...data, id: prodId },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, product });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, message: "ID is required" }, { status: 400 });

    await Product.deleteOne({ id });
    return NextResponse.json({ success: true, message: "Product deleted from MongoDB Atlas" });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
