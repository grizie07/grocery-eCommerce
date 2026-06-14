import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [orderItemSchema],

    totalAmount: {
      type: Number,
      required: true,
    },

    // 🔹 PAYMENT (SIMULATED)
    paymentMethod: {
      type: String,
      enum: ["COD", "ONLINE"],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },

    orderStatus: {
      type: String,
      enum: [
        "placed",
        "packed",
        "out_for_delivery",
        "delivered",
        "cancelled",
      ],
      default: "placed",
    },

    source: {
      type: String,
      enum: ["normal", "scheduled"],
      default: "normal",
    },

    scheduledCartId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cart",
    },
    deliveryAddress: {
  fullAddress: {
    type: String,
    required: true,
  },
  city: String,
  pincode: String,
  phone: String,
},

deliverySlot: {
  type: String,
  enum: ["morning", "afternoon", "evening"],
  default: "morning",
},

deliveryStatus: {
  type: String,
  enum: ["placed", "packed", "out_for_delivery", "delivered"],
  default: "placed",
},

estimatedDelivery: {
  type: Date,
},
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
