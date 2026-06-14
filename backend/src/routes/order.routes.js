import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";
import {
  getMyOrders,
  getSellerOrders,
  updateDeliveryStatus,
  checkoutOrder,
  cancelOrder,
} from "../controllers/order.controller.js";

const router = express.Router(); // ✅ MUST COME FIRST

// Buyer checkout
router.post(
  "/checkout",
  authMiddleware,
  roleMiddleware("buyer"),
  checkoutOrder
);

// Buyer orders
router.get("/my-orders", authMiddleware, getMyOrders);

// Seller orders
router.get(
  "/seller-orders",
  authMiddleware,
  roleMiddleware("seller", "admin"),
  getSellerOrders
);
router.get("/my-orders", authMiddleware, getMyOrders);

// ❌ CANCEL ORDER (BUYER)
router.patch(
  "/:orderId/cancel",
  authMiddleware,
  roleMiddleware("buyer"),
  cancelOrder
);

// Delivery status update
router.patch(
  "/:orderId/delivery-status",
  authMiddleware,
  roleMiddleware("seller", "admin"),
  updateDeliveryStatus
);


export default router;
