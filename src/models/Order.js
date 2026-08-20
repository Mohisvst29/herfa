import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  customer: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    city: String
  },
  items: [
    {
      name: String,
      price: Number,
      quantity: Number,
      image: String,
      color: String,
      size: String
    }
  ],
  subtotal: Number,
  shipping: Number,
  vat: Number,
  total: Number,
  status: { type: String, default: "pending" },
  paymentMethod: { type: String, default: "stcPay" },
  trackingNumber: String,
  waybillUrl: String,
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
