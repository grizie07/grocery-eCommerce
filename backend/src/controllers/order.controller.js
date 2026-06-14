import Order from "../models/order.model.js";
import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import User from "../models/user.model.js";
/**
 * GET MY ORDERS (BUYER)
 */
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      buyer: req.user._id,
    })
      .populate("items.product", "name price image")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get my orders error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



/**
 * GET SELLER ORDERS (SELLER DASHBOARD)
 */
export const getSellerOrders = async (req, res) => {
  try {
    const sellerId = req.user._id;

    const orders = await Order.find({
      "items.seller": sellerId,
    })
      .populate("buyer", "name email")
      .populate("items.product", "name price image")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get seller orders error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * UPDATE DELIVERY STATUS (SELLER / ADMIN)
 */
export const updateDeliveryStatus = async (req, res) => {
  console.log("SELLER TRYING TO UPDATE 👉", req.user);

  try {
    const { orderId } = req.params;
    const { deliveryStatus } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // ✅ CHECK: seller must own at least one item in the order
    const isSellerInOrder = order.items.some(
      (item) => item.seller.toString() === req.user._id.toString()
    );

    if (!isSellerInOrder) {
      return res.status(403).json({
        message: "You are not authorized to update this order",
      });
    }

    order.orderStatus = deliveryStatus;
    order.deliveryStatus = deliveryStatus;

    await order.save();

    res.status(200).json({
      message: "Delivery status updated",
      order,
    });
  } catch (error) {
    console.error("Update delivery status error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



/**
 * PLACE ORDER (BUYER CHECKOUT)
 */
export const checkoutOrder = async (req, res) => {
  try {
    console.log("CHECKOUT USER 👉", req.user);

    const { addressId, deliverySlot, paymentMethod } = req.body;

    if (!addressId || !paymentMethod) {
      return res.status(400).json({
        message: "Address and payment method are required",
      });
    }

    // 🔹 Get user & selected address
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const selectedAddress = user.addresses.id(addressId);

    if (!selectedAddress) {
      return res.status(400).json({
        message: "Invalid address selected",
      });
    }

    // 🔹 Get cart (ONLY selected items)
    const cart = await Cart.findOne({
      user: req.user._id,
      type: "normal",
      isCheckedOut: false,
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const selectedItems = cart.items.filter(
      (item) => item.selected !== false);

    console.log("CHECKOUT DEBUG 👉", {
  userId: req.user._id,
  addressId,
  cartItems: cart.items.length,
  selectedItems: selectedItems.length,
});

    if (selectedItems.length === 0) {
      return res.status(400).json({
        message: "No items selected for checkout",
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of selectedItems) {
      if (!item.product) {
        return res.status(400).json({ message: "Invalid product in cart" });
      }

      // 🔽 Stock check
      if (item.product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${item.product.name}`,
        });
      }

      totalAmount += item.quantity * item.priceAtAdd;

      orderItems.push({
        product: item.product._id,
        seller: item.product.seller,
        quantity: item.quantity,
        price: item.priceAtAdd,
      });

      // 🔽 Reduce stock
      item.product.stock -= item.quantity;
      await item.product.save();
    }

    // 🔹 Create order
    const order = await Order.create({
      buyer: req.user._id,
      items: orderItems,
      totalAmount,
      paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "pending" : "paid",
      orderStatus: "placed",
      deliveryAddress: selectedAddress,
      deliverySlot,
      source: "normal",
    });

    // 🔹 Mark cart as checked out
    cart.isCheckedOut = true;
    await cart.save();

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // 🔐 Buyer can cancel only their own order
    if (order.buyer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (order.orderStatus !== "placed") {
      return res.status(400).json({
        message: "Order cannot be cancelled after packing",
      });
    }

    // 🔄 Restore stock
    for (const item of order.items) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }

    order.orderStatus = "cancelled";
    await order.save();

    res.status(200).json({
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    console.error("Cancel order error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

