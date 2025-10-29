const express = require("express");
const router = express.Router();
const { Post } = require("../Models/model");

router.get("/", async (req, res) => {
	try {
		const posts = await Post.findAll();
		res.status(200).json({ posts });
	} catch (error) {
		console.log("Error fetching all posts", error);
	}
});

router.get("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id);
		const post = await Post.findByPk(id);
		if (!post) {
			res.status(404).json({ msg: `Post with the id ${id} does not exist.` });
		}
		res.status(200).json(post);
	} catch (error) {
		console.log(`Error fetching product with the id ${id}`);
	}
});

router.post("/", async (req, res) => {
	try {
		console.log(req.body);
		console.log(req.body.title);
		if (!req.body.title) {
			res.status(400).json({ msg: `Error Creating a new Post` });
		}
		const title = req.body.title;
		const newPost = await Post.create({ title });
		res.status(201).json(newPost);
	} catch (error) {
		console.log("Error Creating Posts", error);
	}
});

router.put("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id);
		const post = await Post.findByPk(id);
		if (!post) {
			res.status(404).json({ msg: `Post with the id ${id} does not exist.` });
		}
		if (!req.body.title) {
			res.status(400).json({ msg: `Please include a title` });
		}
		const { title } = req.body.title;
		await post.update({ title });
		res.send(200).json(post);
	} catch (error) {
		console.log("Error updating the post", error);
	}
});

router.put("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id);
		const post = await Post.findByPk(id);
		if (!post) {
			res.status(404).json({ msg: `Post with the id ${id} does not exist.` });
		}
		if (!req.body.title) {
			res.status(400).json({ msg: `Please include a title` });
		}
		const { title } = req.body.title;
		await post.update({ title });
		res.send(200).json(post);
	} catch (error) {
		console.log("Error updating the post", error);
	}
});

router.put("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id);
		const post = await Post.findByPk(id);
		if (!post) {
			res.status(404).json({ msg: `Post with the id ${id} does not exist.` });
		}
		if (!req.body.title) {
			res.status(400).json({ msg: `Please include a title` });
		}
		const { title } = req.body.title;
		await post.update({ title });
		res.send(200).json(post);
	} catch (error) {
		console.log("Error updating the post", error);
	}
});

router.put("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id);
		const post = await Post.findByPk(id);
		if (!post) {
			res.status(404).json({ msg: `Post with the id ${id} does not exist.` });
		}
		if (!req.body.title) {
			res.status(400).json({ msg: `Please include a title` });
		}
		const { title } = req.body.title;
		await post.update({ title });
		res.send(200).json(post);
	} catch (error) {
		console.log("Error updating the post", error);
	}
});

router.delete("/:id", async (req, res) => {
	try {
		const id = parseInt(req.params.id);
		const post = await Post.findByPk(id);
		if (!post) {
			res.status(404).json({ msg: `Post with the id ${id} does not exist.` });
		}
		await post.destroy();
		res.send(200).json({ success: true });
	} catch (error) {
		console.log("Error deleting the post", error);
	}
});

module.exports = router;
