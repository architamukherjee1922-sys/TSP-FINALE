//userController.js
const User = require("../models/User");

// GET LOGGED-IN USER'S FAVOURITE POSTS
const getFavourites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: "favourites",
      populate: { path: "author", select: "name email" },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user.favourites);
  } catch (error) {
    console.error("Get favourites error:", error.message);
    res.status(500).json({ message: "Server error while fetching favourites" });
  }
};

module.exports = { getFavourites };