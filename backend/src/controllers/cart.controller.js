import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

/**
 * GET USER CART
 */
export const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.user._id,
      type: "normal",
      isCheckedOut: false,
    }).populate("items.product", "name price image");

    if (!cart) {
      return res.status(200).json({ items: [] });
    }

    res.status(200).json({ cart });
  } catch (error) {
    console.error("Get cart error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * ADD ITEM TO CART
 */
export const addToCart = async (req, res) => {
  console.log("ADD TO CART BODY:", req.body);

  try {
    const { productId, quantity } = req.body;

    if (!productId || quantity <= 0) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const product = await Product.findById(productId);

    if (!product || !product.isActive) {
      return res.status(404).json({ message: "Product not found" });
    }

    let cart = await Cart.findOne({
      user: req.user._id,
      type: "normal",
      isCheckedOut: false,
    });

    if (!cart) {
      cart = await Cart.create({
        user: req.user._id,
        type: "normal",
        items: [],
      });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({
        product: product._id,
        quantity,
        priceAtAdd: product.price,
        selected: true,
      });
    }

    await cart.save();

    res.status(200).json({
      message: "Added to cart",
      cart,
    });
  } catch (error) {
    console.error("Add to cart error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * REMOVE ITEM FROM CART
 */
export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({
      user: req.user._id,
      type: "normal",
      isCheckedOut: false,
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();

    res.status(200).json({ message: "Item removed", cart });
  } catch (error) {
    console.error("Remove cart item error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * CLEAR CART
 */
export const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.user._id,
      isCheckedOut: false,
      type: "normal",
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({ message: "Cart cleared" });
  } catch (error) {
    console.error("Clear cart error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * TOGGLE ITEM SELECTION
 */
export const toggleCartItemSelection = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({
      user: req.user._id,
      type: "normal",
      isCheckedOut: false,
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      (i) => i.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    item.selected = !item.selected;
    await cart.save();

    res.status(200).json({
      message: "Item selection updated",
      item,
    });
  } catch (error) {
    console.error("Toggle cart item error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * UPDATE ITEM QUANTITY (+ / -)
 */
export const updateCartItemQuantity = async (req, res) => {
  try {
    const { productId } = req.params;
    const { action } = req.body; // "inc" | "dec"

    const cart = await Cart.findOne({
      user: req.user._id,
      type: "normal",
      isCheckedOut: false,
    }).populate("items.product");

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      (i) => i.product._id.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    if (action === "inc") {
      if (item.quantity >= item.product.stock) {
        return res.status(400).json({ message: "Stock limit reached" });
      }
      item.quantity += 1;
    }

    if (action === "dec") {
      if (item.quantity > 1) {
        item.quantity -= 1;
      }
    }

    await cart.save();

    res.status(200).json({
      message: "Quantity updated",
      cart,
    });
  } catch (error) {
    console.error("Update quantity error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
