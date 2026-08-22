import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getContracts,
  createContract,
  updateContractStatus,
} from "../controllers/contractController.js";

const router = express.Router();

router.get("/", protect, getContracts);
router.post("/", protect, createContract);
router.patch("/:id/status", protect, updateContractStatus);

export default router;