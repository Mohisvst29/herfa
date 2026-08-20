import { NextResponse } from "next/server";
import { PaymentGatewayFactory } from "@/utils/gateways/paymentFactory";
import fs from "fs";
import path from "path";

export async function POST(req, { params }) {
  try {
    const { gateway } = await params;
    const body = await req.json();
    const signature = req.headers.get("x-signature") || req.headers.get("authorization") || "";

    const configPath = path.resolve("prisma/gateways_config.json");
    let gatewaysConfig = {};
    if (fs.existsSync(configPath)) {
      gatewaysConfig = JSON.parse(fs.readFileSync(configPath, "utf8"));
    }

    const gatewayConfig = gatewaysConfig[gateway] || {};
    const driver = PaymentGatewayFactory.createDriver(gateway, gatewayConfig);
    const verification = driver.verifyWebhook(body, signature);

    return NextResponse.json({ success: true, received: true, verification });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
