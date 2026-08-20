import { NextResponse } from "next/server";
import { ShippingGatewayFactory } from "@/utils/gateways/shippingFactory";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    const { carrier = "smsa", order, customer } = await req.json();

    if (!order) {
      return NextResponse.json({ success: false, error: "Missing order details" }, { status: 400 });
    }

    const configPath = path.resolve("prisma/shipping_config.json");
    let shippingConfig = {};
    if (fs.existsSync(configPath)) {
      shippingConfig = JSON.parse(fs.readFileSync(configPath, "utf8"));
    }

    const carrierConfig = shippingConfig[carrier] || {};
    const driver = ShippingGatewayFactory.createDriver(carrier, carrierConfig);
    const shipment = await driver.createShipment({ order, customer });

    return NextResponse.json({ success: true, ...shipment });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
