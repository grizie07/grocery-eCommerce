import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";
import {
  addReview,
  getProductReviews,
  getSellerReviews,
} from "../controllers/review.controller.js";

const router = express.Router();

/**
 * ⭐ Add review (Buyer only)
 * POST /api/reviews
 */
router.post(
  "/",
  authMiddleware,
  roleMiddleware("buyer"),
  addReview
);

/**
 * 📦 Get reviews for a product (Public)
 * GET /api/reviews/product/:productId
 */
router.get("/product/:productId", getProductReviews);

/**
 * 🏪 Seller – Get reviews for own products
 * GET /api/reviews/seller
 */
router.get(
  "/seller",
  authMiddleware,
  roleMiddleware("seller"),
  getSellerReviews
);

export default router;
