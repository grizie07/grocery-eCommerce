import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    priceAtAdd: {
      type: Number,
      required: true,
    },

    selected: {
      type: Boolean,
      default: true,
    }
  },
  { _id: false }
);

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: ["normal", "scheduled"],
      default: "normal",
    },

    items: [cartItemSchema],

    isCheckedOut: {
      type: Boolean,
      default: false,
    },

    schedule: {
  frequency: {
    type: String,
    enum: ["weekly", "monthly", "fortnightly", "custom"],
  },

  intervalDays: {
    type: Number, // used only for custom
  },

  nextRunAt: {
    type: Date,
  },

  isPaused: {
    type: Boolean,
    default: false,
  },
},

  },
  { timestamps: true }
);

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;
