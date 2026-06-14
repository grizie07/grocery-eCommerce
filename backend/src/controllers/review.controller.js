import Review from "../models/review.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

/**
 * ⭐ Add Review (Buyer only, delivered orders only)
 */
export const addReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;

    if (!productId || !rating) {
      return res.status(400).json({
        message: "Product and rating are required",
      });
    }

    // 1️⃣ Check product exists
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 2️⃣ Check delivered order exists for this buyer & product
    const deliveredOrder = await Order.findOne({
      buyer: req.user._id,
      orderStatus: "delivered",
      "items.product": productId,
    });

    if (!deliveredOrder) {
      return res.status(403).json({
        message: "You can review only delivered products",
      });
    }

    // 3️⃣ Create review (unique index prevents duplicates)
    const review = await Review.create({
      product: productId,
      buyer: req.user._id,
      rating,
      comment,
    });

    res.status(201).json({
      message: "Review added successfully",
      review,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You have already reviewed this product",
      });
    }

    console.error("Add review error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * 📦 Get reviews for a product (Public)
 */
export const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;

    const reviews = await Review.find({ product: productId })
      .populate("buyer", "name")
      .sort({ createdAt: -1 });

    const avgRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) /
        (reviews.length || 1);

    res.status(200).json({
      count: reviews.length,
      averageRating: Number(avgRating.toFixed(1)),
      reviews,
    });
  } catch (error) {
    console.error("Get product reviews error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * 🏪 Seller – Get reviews for own products
 */
export const getSellerReviews = async (req, res) => {
  try {
    const sellerProducts = await Product.find({
      seller: req.user._id,
    }).select("_id");

    const productIds = sellerProducts.map((p) => p._id);

    const reviews = await Review.find({
      product: { $in: productIds },
    })
      .populate("product", "name")
      .populate("buyer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Seller reviews error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
