import { Request, Response } from "express";
import { Cart } from "../models/Cart";
import { Order } from "../models/Order";
import { env } from "../config/env";
import { razorpayClient } from "../services/payment.service";

// Helper to map cart/guest items → order items
const mapOrderItems = (items: any[]) =>
  items.map((i) => ({
    product: i.product?._id || i.productId,
    title: i.product?.title || i.name,
    variantIndex: i.variantIndex || null,
    selectedSize: i.selectedSize,
    selectedColor: i.selectedColor || null,
    quantity: i.quantity,
    price: i.priceAtAdd || i.salePrice,
  }));

// ---------------- COD Order ----------------
export const createCODOrder = async (req: Request, res: Response) => {
  try {
    const { items: guestItems, customer } = req.body;
    let items = [];
    let subtotal = 0;

    if (req.user) {
      const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");
      if (!cart || cart.items.length === 0)
        return res.status(400).json({ success: false, message: "Cart empty" });

      items = mapOrderItems(cart.items);
      subtotal = cart.items.reduce((sum, i) => sum + i.quantity * i.priceAtAdd, 0);

      cart.items = [];
      await cart.save();
    } else {
      if (!guestItems || guestItems.length === 0)
        return res.status(400).json({ success: false, message: "Cart empty" });

      items = mapOrderItems(guestItems);
      subtotal = guestItems.reduce((sum, i) => sum + i.quantity * i.salePrice, 0);
    }

    const gst = Math.round((subtotal * env.GST_PERCENT) / 100);
    const total = subtotal + gst;

    const order = await Order.create({
      user: req.body.userId || null,
      items,
      address: customer.address || null,
      customer: req.user ? null : customer,
      subtotal,
      gst,
      discount: 0,
      total,
      paymentMethod: "COD",
      status: "PENDING",
    });

    res.status(201).json({ success: true, data: { order } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Order creation failed" });
  }
};

// ---------------- Razorpay Order ----------------
export const createRazorpayOrder = async (req: Request, res: Response) => {
  try {
    const { addressId, items: guestItems, customer } = req.body;
    let items = [];
    let subtotal = 0;

    if (req.user) {
      const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");
      if (!cart || cart.items.length === 0)
        return res.status(400).json({ success: false, message: "Cart empty" });

      items = mapOrderItems(cart.items);
      subtotal = cart.items.reduce((sum, i) => sum + i.quantity * i.priceAtAdd, 0);
    } else {
      if (!guestItems || guestItems.length === 0)
        return res.status(400).json({ success: false, message: "Cart empty" });

      items = mapOrderItems(guestItems);
      subtotal = guestItems.reduce((sum, i) => sum + i.quantity * i.salePrice, 0);
    }

    const gst = Math.round((subtotal * env.GST_PERCENT) / 100);
    const total = subtotal + gst;

    const client = razorpayClient();
    const rpOrder = await client.orders.create({
      amount: total * 100,
      currency: env.CURRENCY,
      receipt: `rcpt_${Date.now()}`,
    });

    const order = await Order.create({
      user: req.user ? req.user.id : null,
      items,
      address: addressId || null,
      customer: req.user ? null : customer,
      subtotal,
      gst,
      discount: 0,
      total,
      paymentMethod: "RAZORPAY",
      status: "PENDING",
      razorpayOrderId: rpOrder.id,
    });

    res.status(201).json({ success: true, data: { order, razorpayOrder: rpOrder } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Razorpay order creation failed" });
  }
};

// ---------------- Mark Paid ----------------
export const markPaid = async (req: Request, res: Response) => {
  try {
    const { orderId, paymentId } = req.body;
    const order = await Order.findByIdAndUpdate(
      orderId,
      { status: "PAID", paymentId },
      { new: true }
    );
    res.json({ success: true, data: { order } });
  } catch (err) {
    res.status(500).json({ success: false, message: "Mark paid failed" });
  }
};