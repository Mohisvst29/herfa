import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export async function GET() {
  try {
    await connectToDatabase();
    return NextResponse.json({
      success: true,
      message: "🚀 تم الاتصال بقاعدة بيانات MongoDB Atlas بنجاح!",
      database: "herfa_store"
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "فشل الاتصال بـ MongoDB Atlas", error: error.message },
      { status: 500 }
    );
  }
}
