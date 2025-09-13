import { Request, Response } from "express";
import { Review } from "../models/Review";

export const addReview = async (req: Request, res: Response) => {
  const { product, rating, comment } = req.body;
  const review = await Review.create({ product, rating, comment, user: req.user.id });
  res.status(201).json({ success: true, data: { review } });
};

export const listReviews = async (req: Request, res: Response) => {
  const { productId } = req.params;
  const reviews = await Review.find({ product: productId }).populate("user", "name").lean();
  res.json({ success: true, data: { reviews } });
};
