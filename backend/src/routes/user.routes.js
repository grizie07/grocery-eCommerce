import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  getMe,
  getMyAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
} from "../controllers/user.controller.js";

const router = express.Router();

// 👤 Logged-in user info
router.get("/me", authMiddleware, getMe);

// 📍 Get saved addresses
router.get("/addresses", authMiddleware, getMyAddresses);

// ➕ Add new address (max 4)
router.post("/addresses", authMiddleware, addAddress);

// Update and Delete routes to be added here in future
router.put("/addresses/:addressId", authMiddleware, updateAddress);
router.delete("/addresses/:addressId", authMiddleware, deleteAddress);

export default router;
