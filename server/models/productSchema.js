import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String },
    price: { type: String },
    image: { type: String },
    description: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model("productsImage", productSchema)