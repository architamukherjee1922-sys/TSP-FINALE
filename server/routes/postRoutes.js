
//postRoutes.js

const express = require("express");
const router = express.Router();
const {
  getAllPosts,
  getMyPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  addFavourite,
} = require("../controllers/postController");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, createPost);

router.get("/", getAllPosts);

router.get("/my-posts", protect, getMyPosts);

router.post("/:id/favourite", protect, addFavourite);

router.get("/:id", getPostById);

router.put("/:id", protect, updatePost);

router.delete("/:id", protect, deletePost);

module.exports = router;