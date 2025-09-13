import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import { addReview, listReviews } from "../controllers/review.controller";

const router = Router();

router.get("/:productId", listReviews);
router.post("/", requireAuth, addReview);

export default router;
