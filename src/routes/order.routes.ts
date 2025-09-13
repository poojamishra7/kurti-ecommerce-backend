import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import { createCODOrder, createRazorpayOrder, markPaid } from "../controllers/order.controller";

const router = Router();
// router.use(requireAuth);

router.post("/cod", createCODOrder);
router.post("/razorpay", createRazorpayOrder);
router.post("/mark-paid", markPaid);

export default router;
