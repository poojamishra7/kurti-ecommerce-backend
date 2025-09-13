import { Request, Response } from "express";
import { Coupon } from "../models/Coupon";

export const applyCoupon = async (req: Request, res: Response) => {
  const { code } = req.body;
  const coupon = await Coupon.findOne({ code, active: true });
  if (!coupon) return res.status(404).json({ success: false, message: "Invalid coupon" });
  res.json({ success: true, data: { coupon } });
};

export const createCoupon = async (req: Request, res: Response) => {
  const coupon = await Coupon.create(req.body);
  res.status(201).json({ success: true, data: { coupon } });
};
