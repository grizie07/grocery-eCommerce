import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";
import {
  createProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

const router = express.Router();

/**
 * ✅ GET PRODUCTS
 * Buyer → all products (stock masked)
 * Seller → only own products (full stock)
 */
router.get("/", authMiddleware, getAllProducts);

/**
 * ✅ CREATE PRODUCT (Seller/Admin)
 */
router.post(
  "/",
  authMiddleware,
  roleMiddleware("seller", "admin"),
  createProduct
);

/**
 * ✅ UPDATE PRODUCT
 */
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("seller", "admin"),
  updateProduct
);

/**
 * ✅ DELETE PRODUCT (Soft)
 */
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("seller", "admin"),
  deleteProduct
);

export default router;
