import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { encrypt, decrypt, maskSecret } from "@/utils/security";

const gatewaysFilePath = path.resolve("prisma/gateways_config.json");

export async function GET() {
  try {
    let gatewaysData = {};
    if (fs.existsSync(gatewaysFilePath)) {
      gatewaysData = JSON.parse(fs.readFileSync(gatewaysFilePath, "utf8"));
    }

    // Mask secret fields before returning to frontend
    const maskedGateways = {};
    for (const [gwKey, config] of Object.entries(gatewaysData)) {
      maskedGateways[gwKey] = { ...config };
      ["secretKey", "clientSecret", "merchantToken", "notificationToken", "webhookSecretToken", "webhookSecret"].forEach(field => {
        if (config[field]) {
          maskedGateways[gwKey][field] = maskSecret(decrypt(config[field]));
        }
      });
    }

    return NextResponse.json({ success: true, gateways: maskedGateways });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    let existingData = {};
    if (fs.existsSync(gatewaysFilePath)) {
      existingData = JSON.parse(fs.readFileSync(gatewaysFilePath, "utf8"));
    }

    // Encrypt sensitive secret fields with AES-256-GCM before saving to disk
    const encryptedGateways = {};
    for (const [gwKey, config] of Object.entries(body)) {
      encryptedGateways[gwKey] = { ...config };
      const secretFields = ["secretKey", "clientSecret", "merchantToken", "notificationToken", "webhookSecretToken", "webhookSecret"];
      
      secretFields.forEach(field => {
        if (config[field] && config[field] !== "••••••••" && !config[field].includes("••••")) {
          encryptedGateways[gwKey][field] = encrypt(config[field]);
        } else if (existingData[gwKey]?.[field]) {
          encryptedGateways[gwKey][field] = existingData[gwKey][field]; // Preserve existing encrypted key
        }
      });
    }

    fs.mkdirSync(path.dirname(gatewaysFilePath), { recursive: true });
    fs.writeFileSync(gatewaysFilePath, JSON.stringify(encryptedGateways, null, 2), "utf8");

    return NextResponse.json({ success: true, message: "🔒 Gateways encrypted and saved securely with AES-256-GCM!" });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
