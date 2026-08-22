import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getPayments,
  createPayment,
  completePayment,
} from "../controllers/paymentController.js";

const router = express.Router();

router.get("/", protect, getPayments);
router.post("/", protect, createPayment);
router.patch("/:id/complete", protect, completePayment);

export default router;