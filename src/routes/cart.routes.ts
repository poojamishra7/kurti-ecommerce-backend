import express from "express";
import {
  addToCart,
  updateCart,
  removeFromCart,
  getCart
} from "../controllers/cart.controller";

const router = express.Router();
router.get("/", getCart);
router.post("/add", addToCart);
router.put("/update", updateCart);
router.delete("/remove", removeFromCart);

export default router;
