import { Router } from "express";
import auth from "./auth.routes";
import products from "./product.routes";
import cart from "./cart.routes";
import orders from "./order.routes";
import coupons from "./coupon.routes";
import addresses from "./address.routes";
import reviews from "./review.routes";

const router = Router();

router.use("/auth", auth);
router.use("/products", products);
router.use("/cart", cart);
router.use("/orders", orders);
router.use("/coupons", coupons);
router.use("/addresses", addresses);
router.use("/reviews", reviews);

export default router;
