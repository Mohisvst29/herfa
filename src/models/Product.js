import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  enName: String,
  category: { type: String, default: "jalabiyas" },
  price: { type: Number, required: true },
  originalPrice: Number,
  image: String,
  images: [String],
  colors: [String],
  sizes: [String],
  stock: { type: Number, default: 10 },
  weight: { type: Number, default: 1.0 },
  dimensions: { type: String, default: "30x20x10" },
  badge: String,
  featured: { type: Boolean, default: true },
  description: String,
  enDescription: String
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
