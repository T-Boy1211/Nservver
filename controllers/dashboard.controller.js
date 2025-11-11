const User = require("../models/user.model");

exports.dashboard = async (req, res) => {
  try {
    const users = await User.find();
    return res.status(200).json({ users });
  } catch (error) {
    console.error("Dashboard error:", error);
    return res.status(500).json({ message: "Server error", error });
  }
};
