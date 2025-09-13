import mongoose, { Schema, Document, Model } from "mongoose";

interface IOrderItem {
  product: String;
  title: string;
  variantIndex?: number;
  selectedSize: string;       // added
  selectedColor?: string;     // added
  quantity: number;
  price: number;
}

interface ICustomerInfo {
  name: string;
  email: string;
  mobile: string;
  address: string;
}

export interface IOrder extends Document {
  userId?: string; // logged-in users
  customer?: ICustomerInfo;       // guest checkout
  items: IOrderItem[];
  address?: string;
  subtotal: number;
  gst: number;
  discount: number;
  total: number;
  paymentMethod: "COD" | "RAZORPAY";
  status: "PENDING" | "PAID" | "CANCELLED";
  razorpayOrderId?: string;
  paymentId?: string;
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    product: { type: String, required: true },
    title: { type: String, required: true },
    variantIndex: Number,
    selectedSize: { type: String, required: true },
    selectedColor: { type: String },              
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
  },
  { _id: false }
);

const customerSchema = new Schema<ICustomerInfo>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    address: { type: String, required: true }
  },
  { _id: false }
);

const orderSchema = new Schema<IOrder>(
  {
    userId: { type: String},
    customer: customerSchema,
    items: [orderItemSchema],
    address: { type: Schema.Types.Mixed },
    subtotal: { type: Number, required: true },
    gst: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["COD", "RAZORPAY"], required: true },
    status: { type: String, enum: ["PENDING", "PAID", "CANCELLED"], default: "PENDING" },
    razorpayOrderId: String,
    paymentId: String
  },
  { timestamps: true }
);

export const Order: Model<IOrder> = mongoose.model<IOrder>("Order", orderSchema);
