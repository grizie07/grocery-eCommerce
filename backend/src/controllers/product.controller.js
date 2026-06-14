import Product from "../models/product.model.js";

/**
 * CREATE PRODUCT (Seller/Admin)
 */
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category, image } = req.body;

    if (!name || !price || !category || !image) {
      return res.status(400).json({
        message: "Name, price, category and image are required",
      });
    }

    const product = await Product.create({
      name,
      description,
      price,
      stock,
      category,
      image,
      seller: req.user._id,
    });

    res.status(201).json({
      message: "Product created",
      product,
    });
  } catch (error) {
    console.error("Create product error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET ALL PRODUCTS
 * - Seller → only own products (full stock)
 * - Buyer  → all products (stock masked + ratings)
 */
export const getAllProducts = async (req, res) => {
  console.log("Get products user", req.user);
  try {
    let products;

    // 👤 SELLER VIEW
    if (req.user?.role === "seller") {
      products = await Product.find({
        seller: req.user._id,
        isActive: true,
      })
        .populate("reviews", "rating")
        .sort({ createdAt: -1 });

      products = products.map((p) => {
        const totalReviews = p.reviews.length;
        const averageRating =
          totalReviews === 0
            ? 0
            : (
                p.reviews.reduce((sum, r) => sum + r.rating, 0) /
                totalReviews
              ).toFixed(1);

        return {
          ...p.toObject(),
          averageRating,
          totalReviews,
        };
      });
    }

    // 🧑 BUYER VIEW
    else {
      products = await Product.find({ isActive: true })
        .populate("seller", "name")
        .populate("reviews", "rating")
        .sort({ createdAt: -1 });

      products = products.map((p) => {
        const totalReviews = p.reviews.length;
        const averageRating =
          totalReviews === 0
            ? 0
            : (
                p.reviews.reduce((sum, r) => sum + r.rating, 0) /
                totalReviews
              ).toFixed(1);

        return {
          ...p.toObject(),
          inStock: p.stock > 0,
          stock: undefined, // 🔒 hide number
          averageRating,
          totalReviews,
        };
      });
    }

    res.status(200).json({ products });
  } catch (error) {
    console.error("Get products error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * UPDATE PRODUCT (Seller/Admin)
 */
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (
      req.user.role === "seller" &&
      product.seller.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    Object.assign(product, req.body);
    await product.save();

    res.status(200).json({
      message: "Product updated",
      product,
    });
  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * SOFT DELETE PRODUCT
 */
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (
      req.user.role === "seller" &&
      product.seller.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    product.isActive = false;
    await product.save();

    res.status(200).json({
      message: "Product deleted",
    });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
