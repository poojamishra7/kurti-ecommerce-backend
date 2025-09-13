import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICartItem {
  product: mongoose.Types.ObjectId;
  selectedSize: string;
  selectedColor?: string;   // 👈 added
  quantity: number;
  priceAtAdd: number;
}

export interface ICart extends Document {
  user: mongoose.Types.ObjectId;
  items: ICartItem[];
  couponCode?: string;
}

const cartItemSchema = new Schema<ICartItem>(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    selectedSize: { type: String, required: true },
    selectedColor: { type: String }, // 👈 optional
    quantity: { type: Number, required: true, min: 1 },
    priceAtAdd: { type: Number, required: true },
  },
  { _id: false }
);

const cartSchema = new Schema<ICart>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    items: [cartItemSchema],
    couponCode: String
  },
  { timestamps: true }
);

export const Cart: Model<ICart> = mongoose.model<ICart>("Cart", cartSchema);
