import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import StoreSetting from "@/models/StoreSetting";

export async function GET(req) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const key = searchParams.get("key");
    
    if (key) {
      const setting = await StoreSetting.findOne({ key });
      return NextResponse.json({ success: true, setting: setting ? setting.value : null });
    }

    const settings = await StoreSetting.find({});
    const map = {};
    settings.forEach((s) => { map[s.key] = s.value; });
    return NextResponse.json({ success: true, settings: map });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectToDatabase();
    const { key, value } = await req.json();
    if (!key) return NextResponse.json({ success: false, message: "Key is required" }, { status: 400 });

    const updated = await StoreSetting.findOneAndUpdate(
      { key },
      { key, value },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, setting: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
