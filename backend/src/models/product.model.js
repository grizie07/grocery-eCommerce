import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
    },

    // 🆕 CATEGORY (FOR FILTERING)
    category: {
      type: String,
      enum: [
        "Vegetables",
        "Fruits",
        "Dairy",
        "Snacks",
        "Beverages",
        "Household",
      ],
      required: true,
    },

    // 🆕 IMAGE (URL BASED)
    image: {
      type: String,
      default: "/loading.png",
    },

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
    reviews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review",
      },
    ],
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
