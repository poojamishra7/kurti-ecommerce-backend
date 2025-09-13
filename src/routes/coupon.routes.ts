import { Router } from "express";
import { requireAuth, requireRole } from "../middlewares/auth";
import { applyCoupon, createCoupon } from "../controllers/coupon.controller";

const router = Router();

router.post("/apply", requireAuth, applyCoupon);
router.post("/", requireAuth, requireRole("admin"), createCoupon);

export default router;
