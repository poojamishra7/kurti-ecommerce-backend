import { Router } from "express";
import { requireAuth } from "../middlewares/auth";
import { listAddresses, addAddress, removeAddress } from "../controllers/address.controller";

const router = Router();
router.use(requireAuth);

router.get("/", listAddresses);
router.post("/", addAddress);
router.delete("/:id", removeAddress);

export default router;
