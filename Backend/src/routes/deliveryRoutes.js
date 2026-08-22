import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getDeliveries,
  createDelivery,
  updateDeliveryStatus,
} from "../controllers/deliveryController.js";

const router = express.Router();

// Get deliveries
router.get("/", protect, getDeliveries);

// Create delivery
router.post("/", protect, createDelivery);

// Update delivery status
router.patch(
  "/:id/status",
  protect,
  updateDeliveryStatus
);

export default router;