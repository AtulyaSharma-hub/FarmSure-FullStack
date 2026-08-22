import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getRequirements,
  createRequirement,
  updateRequirement,
  deleteRequirement,
} from "../controllers/requirementController.js";

const router = express.Router();

router.get("/", protect, getRequirements);
router.post("/", protect, createRequirement);
router.put("/:id", protect, updateRequirement);
router.delete("/:id", protect, deleteRequirement);

export default router;