import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getOffers,
  createOffer,
  updateOffer,
  deleteOffer,
} from "../controllers/offerController.js";

const router = express.Router();

router.get("/", protect, getOffers);
router.post("/", protect, createOffer);
router.put("/:id", protect, updateOffer);
router.delete("/:id", protect, deleteOffer);

export default router;