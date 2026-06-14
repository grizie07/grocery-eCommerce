import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

/**
 * CREATE SCHEDULED CART
 */
export const createScheduledCart = async (req, res) => {
  try {
    const { items, frequency, intervalDays } = req.body;

    if (!items || items.length === 0 || !frequency) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const cartItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product || !product.isActive) {
        return res.status(404).json({ message: "Product not found" });
      }

      cartItems.push({
        product: product._id,
        quantity: item.quantity,
        priceAtAdd: product.price,
      });
    }

    const now = new Date();
    let nextRunAt = new Date(now);

    if (frequency === "weekly") nextRunAt.setDate(now.getDate() + 7);
    if (frequency === "fortnightly") nextRunAt.setDate(now.getDate() + 14);
    if (frequency === "monthly") nextRunAt.setMonth(now.getMonth() + 1);
    if (frequency === "custom" && intervalDays) {
      nextRunAt.setDate(now.getDate() + intervalDays);
    }

    const scheduledCart = await Cart.create({
      user: req.user._id, // ✅ CORRECT
      type: "scheduled",
      items: cartItems,
      schedule: {
        frequency,
        intervalDays,
        nextRunAt,
        isPaused: false,
      },
    });

    res.status(201).json({
      message: "Scheduled cart created",
      scheduledCart,
    });
  } catch (error) {
    console.error("Scheduled cart error FULL:", error);
    res.status(500).json({ message: error.message });
  }
};


/**
 * GET MY SCHEDULED CARTS
 */
export const getScheduledCarts = async (req, res) => {
  try {
    const carts = await Cart.find({
      user: req.user._id,
      type: "scheduled",
    }).populate("items.product", "name price");

    res.status(200).json({ carts });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * PAUSE SCHEDULED CART
 */
export const pauseScheduledCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      _id: req.params.id,
      user: req.user._id,
      type: "scheduled",
    });

    if (!cart) {
      return res.status(404).json({ message: "Scheduled cart not found" });
    }

    cart.schedule.isPaused = true;
    await cart.save();

    res.status(200).json({
      message: "Scheduled cart paused",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * RESUME SCHEDULED CART
 */
export const resumeScheduledCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      _id: req.params.id,
      user: req.user._id,
      type: "scheduled",
    });

    if (!cart) {
      return res.status(404).json({ message: "Scheduled cart not found" });
    }

    cart.schedule.isPaused = false;

    // Optional: reset next run to future
    if (cart.schedule.nextRunAt < new Date()) {
      cart.schedule.nextRunAt = new Date(Date.now() + 60 * 1000);
    }

    await cart.save();

    res.status(200).json({
      message: "Scheduled cart resumed",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
