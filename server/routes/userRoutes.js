//userRoutes.js
const express = require("express");
const router = express.Router();
const { getFavourites } = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");

router.get("/favourites", protect, getFavourites);

module.exports = router;