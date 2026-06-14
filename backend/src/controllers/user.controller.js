import User from "../models/user.model.js";

/**
 * 👤 Get logged-in user basic info
 */
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select(
      "_id name email role"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      user,
    });
  } catch (error) {
    console.error("Get me error:", error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

/**
 * 📍 Get logged-in user's saved addresses
 */
export const getMyAddresses = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("addresses");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      count: user.addresses.length,
      addresses: user.addresses,
    });
  } catch (error) {
    console.error("Get addresses error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * ➕ Add new address (max 4)
 */
export const addAddress = async (req, res) => {
  try {
    const { fullAddress, city, pincode, phone } = req.body;

    if (!fullAddress || !city || !pincode || !phone) {
      return res.status(400).json({
        message: "All address fields are required",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🚫 Max 4 addresses rule
    if (user.addresses.length >= 4) {
      return res.status(400).json({
        message: "Maximum 4 addresses allowed",
      });
    }

    user.addresses.push({
      fullAddress,
      city,
      pincode,
      phone,
    });

    await user.save();

    res.status(201).json({
      message: "Address added successfully",
      addresses: user.addresses,
    });
  } catch (error) {
    console.error("Add address error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * ✏️ Update address
 */
export const updateAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const { fullAddress, city, pincode, phone } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const address = user.addresses.id(addressId);
    if (!address)
      return res.status(404).json({ message: "Address not found" });

    
    address.fullAddress = fullAddress ?? address.fullAddress;
    address.city = city ?? address.city;
    address.pincode = pincode ?? address.pincode;
    address.phone = phone ?? address.phone;

    await user.save();

    res.json({ message: "Address updated", addresses: user.addresses });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * 🗑️ Delete address
 */
export const deleteAddress = async (req, res) => {
  try {
    const { addressId } = req.params;

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.addresses = user.addresses.filter(
      (a) => a._id.toString() !== addressId
    );

    await user.save();

    res.json({ message: "Address deleted", addresses: user.addresses });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
