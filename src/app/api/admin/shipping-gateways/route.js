import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { encrypt, decrypt, maskSecret } from "@/utils/security";

const shippingFilePath = path.resolve("prisma/shipping_config.json");

export async function GET() {
  try {
    let shippingData = {};
    if (fs.existsSync(shippingFilePath)) {
      shippingData = JSON.parse(fs.readFileSync(shippingFilePath, "utf8"));
    }

    const maskedShipping = {};
    for (const [carrierKey, config] of Object.entries(shippingData)) {
      maskedShipping[carrierKey] = { ...config };
      ["apiKey", "passkey", "accountPassword"].forEach(field => {
        if (config[field]) {
          maskedShipping[carrierKey][field] = maskSecret(decrypt(config[field]));
        }
      });
    }

    return NextResponse.json({ success: true, shipping: maskedShipping });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    let existingData = {};
    if (fs.existsSync(shippingFilePath)) {
      existingData = JSON.parse(fs.readFileSync(shippingFilePath, "utf8"));
    }

    const encryptedShipping = {};
    for (const [carrierKey, config] of Object.entries(body)) {
      encryptedShipping[carrierKey] = { ...config };
      const secretFields = ["apiKey", "passkey", "accountPassword"];
      
      secretFields.forEach(field => {
        if (config[field] && config[field] !== "••••••••" && !config[field].includes("••••")) {
          encryptedShipping[carrierKey][field] = encrypt(config[field]);
        } else if (existingData[carrierKey]?.[field]) {
          encryptedShipping[carrierKey][field] = existingData[carrierKey][field];
        }
      });
    }

    fs.mkdirSync(path.dirname(shippingFilePath), { recursive: true });
    fs.writeFileSync(shippingFilePath, JSON.stringify(encryptedShipping, null, 2), "utf8");

    return NextResponse.json({ success: true, message: "🔒 Shipping drivers encrypted and saved securely with AES-256-GCM!" });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
