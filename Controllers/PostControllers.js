const { Post } = require("../Models/model");

// @route  GET /api/posts
const getPosts = async (req, res, next) => {
	try {
		const limit = parseInt(req.query.limit);
		const options = {};
		if (!isNaN(limit) && limit > 0) {
			options.limit = limit;
		}
		const posts = await Post.findAll(options);
		res.status(200).json(posts);
	} catch (err) {
		next(err);
	}
};

// @route   GET /api/posts/:id
const getPost = async (req, res, next) => {
	try {
		const id = parseInt(req.params.id);
		const post = await Post.findByPk(id);
		if (!post) {
			const error = new Error(`A post with the id ${id} was not found.`);
			error.status = 404;
			return next(error);
		}
		res.status(200).json(post);
	} catch (err) {
		next(err);
	}
};

// @desc    Create a new post
// @route   POST /api/posts
const createPost = async (req, res, next) => {
	try {
		const { title } = req.body;
		if (!title) {
			const error = new Error(`Please include the title.`);
			error.status = 400;
			return next(error);
		}
		const newPost = await Post.create({ title });
		res.status(201).json(newPost);
	} catch (err) {
		next(err);
	}
};

// @desc    Update Post
// @route   PUT /api/posts/:id
const updatePost = async (req, res, next) => {
	try {
		const id = parseInt(req.params.id);
		const post = await Post.findByPk(id);
		if (!post) {
			const error = new Error(`A post with the id ${id} was not found.`);
			error.status = 404;
			return next(error);
		}
		const { title } = req.body;
		if (!title) {
			const error = new Error(`Please include the title.`);
			error.status = 400;
			return next(error);
		}
		await post.update({ title });
		res.status(200).json(post);
	} catch (err) {
		next(err);
	}
};

// @route   DELETE /api/posts/:id
const deletePost = async (req, res, next) => {
	try {
		const id = parseInt(req.params.id);
		const post = await Post.findByPk(id);
		if (!post) {
			const error = new Error(`A post with the id ${id} was not found.`);
			error.status = 404;
			return next(error);
		}
		await post.destroy();
		res.status(200).json({ success: true });
	} catch (err) {
		next(err);
	}
};

module.exports = { getPosts, getPost, createPost, updatePost, deletePost };
