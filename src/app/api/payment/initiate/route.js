import { NextResponse } from "next/server";
import { PaymentGatewayFactory } from "@/utils/gateways/paymentFactory";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    const body = await req.json();
    const { gateway, order, amount, customer } = body;

    if (!gateway || !order || !amount) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    // Load server-side encrypted gateway configuration
    const configPath = path.resolve("prisma/gateways_config.json");
    let gatewaysConfig = {};
    if (fs.existsSync(configPath)) {
      gatewaysConfig = JSON.parse(fs.readFileSync(configPath, "utf8"));
    }

    const gatewayConfig = gatewaysConfig[gateway] || { enabled: true };
    const driver = PaymentGatewayFactory.createDriver(gateway, gatewayConfig);
    const result = await driver.initiate({ order, amount, customer });

    return NextResponse.json({ success: true, ...result });
  } catch (err) {
    console.error("Payment initiation error:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
