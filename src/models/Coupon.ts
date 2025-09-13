import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICoupon extends Document {
  code: string;
  description?: string;
  discountPercent?: number;
  discountFlat?: number;
  minOrder?: number;
  maxDiscount?: number;
  startsAt?: Date;
  expiresAt?: Date;
  active: boolean;
}

const couponSchema = new Schema<ICoupon>(
  {
    code: { type: String, unique: true, required: true, uppercase: true },
    description: String,
    discountPercent: Number,
    discountFlat: Number,
    minOrder: Number,
    maxDiscount: Number,
    startsAt: Date,
    expiresAt: Date,
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Coupon: Model<ICoupon> = mongoose.model<ICoupon>("Coupon", couponSchema);
