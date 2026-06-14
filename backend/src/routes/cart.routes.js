import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  getCart,
  addToCart,
  removeFromCart,
  clearCart,
  toggleCartItemSelection,
  updateCartItemQuantity,
} from "../controllers/cart.controller.js";

const router = express.Router();

router.get("/", authMiddleware, getCart);
// router.post("/add", authMiddleware, addToCart);
router.post(
  "/add",
  (req, res, next) => {
    console.log("🔥 CART ROUTE HIT");
    next();
  },
  authMiddleware,
  addToCart
);

router.delete("/remove/:productId", authMiddleware, removeFromCart);
router.delete("/clear", authMiddleware, clearCart);
router.patch("/select/:productId", authMiddleware, toggleCartItemSelection);
router.patch("/quantity/:productId", authMiddleware, updateCartItemQuantity);


export default router;
