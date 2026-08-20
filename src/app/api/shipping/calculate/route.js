import { NextResponse } from "next/server";
import { ShippingGatewayFactory } from "@/utils/gateways/shippingFactory";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    const { carrier = "smsa", cart = [], city = "الرياض", weight = 1.0 } = await req.json();

    const configPath = path.resolve("prisma/shipping_config.json");
    let shippingConfig = {};
    if (fs.existsSync(configPath)) {
      shippingConfig = JSON.parse(fs.readFileSync(configPath, "utf8"));
    }

    const carrierConfig = shippingConfig[carrier] || {};
    const driver = ShippingGatewayFactory.createDriver(carrier, carrierConfig);
    const result = await driver.calculateRate({ cart, city, weight });

    return NextResponse.json({ success: true, ...result });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
