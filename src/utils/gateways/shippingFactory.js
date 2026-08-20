import { decrypt } from "../security";

/**
 * Unified Shipping Strategy / Factory Pattern Interface
 */
class SMSADriver {
  constructor(config) {
    this.config = config;
  }

  async calculateRate({ cart, city, weight = 1.0 }) {
    const flatFee = this.config.flatRate || 25;
    const freeLimit = this.config.freeShippingLimit || 300;
    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartTotal >= freeLimit) return { fee: 0, isFree: true, carrier: "SMSA Express" };
    if (this.config.pricingMode === "flat") return { fee: flatFee, isFree: false, carrier: "SMSA Express" };

    // Dynamic rate based on weight (kg)
    const baseWeight = 2.0; // up to 2kg = 25 SAR
    const extraPerKg = 5;
    let fee = flatFee;
    if (weight > baseWeight) {
      fee += Math.ceil(weight - baseWeight) * extraPerKg;
    }
    return { fee, isFree: false, carrier: "SMSA Express (ديناميكي)" };
  }

  async createShipment({ order, customer }) {
    const apiKey = decrypt(this.config.apiKey);
    const pass = decrypt(this.config.passkey);
    const trackingNumber = `SMSA-${Math.floor(10000000 + Math.random() * 90000000)}`;

    return {
      success: true,
      carrier: "SMSA Express",
      trackingNumber,
      waybillUrl: `/api/shipping/label?tracking=${trackingNumber}&order=${order.id}`,
      estimatedDelivery: "1 - 3 أيام عمل"
    };
  }
}

class AramexDriver {
  constructor(config) {
    this.config = config;
  }

  async calculateRate({ cart, city, weight = 1.0 }) {
    const flatFee = this.config.flatRate || 28;
    const freeLimit = this.config.freeShippingLimit || 300;
    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartTotal >= freeLimit) return { fee: 0, isFree: true, carrier: "أرامكس Aramex" };
    return { fee: flatFee, isFree: false, carrier: "أرامكس Aramex" };
  }

  async createShipment({ order, customer }) {
    const trackingNumber = `ARMX-${Math.floor(10000000 + Math.random() * 90000000)}`;
    return {
      success: true,
      carrier: "Aramex",
      trackingNumber,
      waybillUrl: `/api/shipping/label?tracking=${trackingNumber}&order=${order.id}`,
      estimatedDelivery: "2 - 4 أيام عمل"
    };
  }
}

class SPLDriver {
  constructor(config) {
    this.config = config;
  }

  async calculateRate({ cart, city, weight = 1.0 }) {
    const flatFee = this.config.flatRate || 20;
    return { fee: flatFee, isFree: false, carrier: "سُبل البريد السعودي" };
  }

  async createShipment({ order, customer }) {
    const trackingNumber = `SPL-${Math.floor(10000000 + Math.random() * 90000000)}`;
    return {
      success: true,
      carrier: "SPL Saudi Post",
      trackingNumber,
      waybillUrl: `/api/shipping/label?tracking=${trackingNumber}&order=${order.id}`,
      estimatedDelivery: "2 - 5 أيام عمل"
    };
  }
}

class OTODriver {
  constructor(config) {
    this.config = config;
  }

  async calculateRate({ cart, city, weight = 1.0 }) {
    const flatFee = this.config.flatRate || 22;
    return { fee: flatFee, isFree: false, carrier: "منصة OTO للشحن" };
  }

  async createShipment({ order, customer }) {
    const trackingNumber = `OTO-${Math.floor(10000000 + Math.random() * 90000000)}`;
    return {
      success: true,
      carrier: "OTO Shipping Engine",
      trackingNumber,
      waybillUrl: `/api/shipping/label?tracking=${trackingNumber}&order=${order.id}`,
      estimatedDelivery: "1 - 2 أيام عمل"
    };
  }
}

/**
 * Shipping Driver Factory
 */
export class ShippingGatewayFactory {
  static createDriver(carrierName, config) {
    switch (carrierName.toLowerCase()) {
      case "smsa":
        return new SMSADriver(config);
      case "aramex":
        return new AramexDriver(config);
      case "spl":
        return new SPLDriver(config);
      case "oto":
        return new OTODriver(config);
      default:
        return new SMSADriver(config);
    }
  }
}
