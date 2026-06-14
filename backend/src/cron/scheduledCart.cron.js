import cron from "node-cron";
import Cart from "../models/cart.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

const calculateNextRun = (cart) => {
  const now = new Date();
  const next = new Date(now);

  const { frequency, intervalDays } = cart.schedule;

  if (frequency === "weekly") next.setDate(now.getDate() + 7);
  if (frequency === "fortnightly") next.setDate(now.getDate() + 14);
  if (frequency === "monthly") next.setMonth(now.getMonth() + 1);
  if (frequency === "custom") next.setDate(now.getDate() + intervalDays);

  return next;
};

const processScheduledCarts = async () => {
  console.log("⏰ Cron running: checking scheduled carts");

  const dueCarts = await Cart.find({
    type: "scheduled",
    "schedule.isPaused": false,
    "schedule.nextRunAt": { $lte: new Date() },
  });

  for (const cart of dueCarts) {
    // 🔐 Idempotency check
    const alreadyOrdered = await Order.findOne({
      scheduledCartId: cart._id,
      createdAt: { $gte: cart.schedule.nextRunAt },
    });

    if (alreadyOrdered) continue;

    let totalAmount = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const product = await Product.findById(item.product);
      if (!product || !product.isActive) continue;

      totalAmount += item.quantity * item.priceAtAdd;

      orderItems.push({
        product: product._id,
        seller: product.seller,
        quantity: item.quantity,
        price: item.priceAtAdd,
      });
    }

    if (orderItems.length === 0) continue;

    // ✅ CREATE ORDER (COMPASS WILL CHANGE HERE)
    await Order.create({
      buyer: cart.user,
      items: orderItems,
      totalAmount,
      source: "scheduled",
      scheduledCartId: cart._id,
    });

    // 🔁 Update next run
    cart.schedule.nextRunAt = calculateNextRun(cart);
    await cart.save();
  }

};

// ⏱️ Run every minute (for testing)
cron.schedule("* * * * *", processScheduledCarts);

export default processScheduledCarts;
