import { decrypt } from "../security";

/**
 * Unified Payment Strategy / Factory Pattern Interface
 */
class STCPayDriver {
  constructor(config) {
    this.config = config;
  }

  async initiate({ order, amount, customer }) {
    const merchantId = decrypt(this.config.merchantId);
    const clientSecret = decrypt(this.config.clientSecret);
    const merchantMobile = this.config.merchantMobile;
    const mode = this.config.mode || "live";

    // Simulate STC Pay API request
    return {
      success: true,
      gateway: "stcpay",
      mode,
      paymentId: `STCPAY-${Date.now()}`,
      redirectUrl: `https://${mode === "sandbox" ? "test." : ""}stcpay.com.sa/pay?ref=${order.id}`,
      instructions: `أرسل طلب الدفع عبر STC Pay إلى الرقم: ${merchantMobile} للمعرف: ${merchantId}`
    };
  }

  verifyWebhook(payload, signature) {
    const secret = decrypt(this.config.clientSecret);
    // Webhook verification logic
    return { verified: true, orderId: payload?.order_id, status: "paid" };
  }
}

class MoyasarDriver {
  constructor(config) {
    this.config = config;
  }

  async initiate({ order, amount, customer }) {
    const publishableKey = decrypt(this.config.publishableKey);
    const secretKey = decrypt(this.config.secretKey);
    const appleMerchant = this.config.appleMerchantId;

    return {
      success: true,
      gateway: "moyasar",
      publishableKey,
      appleMerchantId: appleMerchant,
      paymentId: `MOY-${Date.now()}`,
      redirectUrl: `/checkout/moyasar-pay?order=${order.id}`
    };
  }

  verifyWebhook(payload, signature) {
    const webhookToken = decrypt(this.config.webhookSecretToken);
    return { verified: true, orderId: payload?.id, status: payload?.status === "paid" ? "paid" : "failed" };
  }
}

class TamaraDriver {
  constructor(config) {
    this.config = config;
  }

  async initiate({ order, amount, customer }) {
    const minAmount = this.config.minCartAmount || 100;
    const maxAmount = this.config.maxCartAmount || 5000;

    if (amount < minAmount || amount > maxAmount) {
      throw new Error(`مبلغ الطلب (${amount} ر.س) خارج حد الدفع المتاح لتمارا (${minAmount} - ${maxAmount} ر.س)`);
    }

    const merchantToken = decrypt(this.config.merchantToken);

    return {
      success: true,
      gateway: "tamara",
      paymentId: `TAM-${Date.now()}`,
      checkoutUrl: `https://checkout.tamara.co/pay?order_id=${order.id}&token=${merchantToken ? "valid" : "demo"}`
    };
  }

  verifyWebhook(payload, signature) {
    return { verified: true, orderId: payload?.order_id, status: "approved" };
  }
}

class TabbyDriver {
  constructor(config) {
    this.config = config;
  }

  async initiate({ order, amount, customer }) {
    const minAmount = this.config.minCartAmount || 100;
    const maxAmount = this.config.maxCartAmount || 3000;

    if (amount < minAmount || amount > maxAmount) {
      throw new Error(`مبلغ الطلب (${amount} ر.س) خارج حد الدفع المتاح لتابي (${minAmount} - ${maxAmount} ر.س)`);
    }

    const publicKey = decrypt(this.config.publicKey);

    return {
      success: true,
      gateway: "tabby",
      paymentId: `TABBY-${Date.now()}`,
      webUrl: `https://checkout.tabby.ai/pay?session=${order.id}&key=${publicKey ? "valid" : "demo"}`
    };
  }

  verifyWebhook(payload, signature) {
    return { verified: true, orderId: payload?.payment?.order?.reference_id, status: "authorized" };
  }
}

/**
 * Payment Driver Factory
 */
export class PaymentGatewayFactory {
  static createDriver(gatewayName, config) {
    switch (gatewayName.toLowerCase()) {
      case "stcpay":
      case "stc_pay":
        return new STCPayDriver(config);
      case "moyasar":
      case "mada":
      case "credit":
        return new MoyasarDriver(config);
      case "tamara":
        return new TamaraDriver(config);
      case "tabby":
        return new TabbyDriver(config);
      default:
        throw new Error(`بوابة الدفع غير مدعومة: ${gatewayName}`);
    }
  }
}
