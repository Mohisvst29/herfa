import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function GET() {
  try {
    await connectToDatabase();
    const orders = await Order.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, orders });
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
      await Order.deleteMany({});
      const created = await Order.insertMany(data);
      return NextResponse.json({ success: true, orders: created });
    }

    const orderId = data.id || `ERTH-${Math.floor(1000 + Math.random() * 9000)}`;
    const order = await Order.findOneAndUpdate(
      { id: orderId },
      { ...data, id: orderId },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, order });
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

    await Order.deleteOne({ id });
    return NextResponse.json({ success: true, message: "Order deleted from MongoDB Atlas" });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
