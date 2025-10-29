const express = require("express");
const {
	getPosts,
	getPost,
	createPost,
	updatePost,
	deletePost,
} = require("../Controllers/PostControllers");
const router = express.Router();

// get all posts
router.get("/", getPosts);

// get a specific post
router.get("/:id", getPost);

// create a new post
router.post("/", createPost);

// Update post
router.put("/:id", updatePost);

// Delete
router.delete("/:id", deletePost);

module.exports = router;
