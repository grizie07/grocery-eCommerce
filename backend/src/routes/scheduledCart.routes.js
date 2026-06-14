import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  createScheduledCart,
  getScheduledCarts,
  pauseScheduledCart,
  resumeScheduledCart,
} from "../controllers/scheduledCart.controller.js";

const router = express.Router();

router.post("/", authMiddleware, createScheduledCart);
router.get("/", authMiddleware, getScheduledCarts);
router.patch("/:id/pause", authMiddleware, pauseScheduledCart);
router.patch("/:id/resume", authMiddleware, resumeScheduledCart);


export default router;
