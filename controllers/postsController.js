const Post = require("../models/posts");
const CustomError = require("../utils/CustomError");

// Create post
const createPost = async (req, res, next) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.status(201).json({
      status: "success",
      message: "Post created successfully",
      data: post,
    });
  } catch (err) {
    next(err);
  }
};

// Get all posts (with pagination)
const getAllPosts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      Post.find()
        .populate("userId", "name email")
        .skip(Number(skip))
        .limit(Number(limit))
        .sort({ createdAt: -1 }),
      Post.countDocuments(),
    ]);

    res.status(200).json({
      status: "success",
      message: "Posts fetched successfully",
      data: posts,
      pagination: {
        page: Number(page),
        total,
        totalPages: Math.ceil(total / Number(limit)),
        limit: Number(limit),
      },
    });
  } catch (err) {
    next(err);
  }
};

// Get post by ID
const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate("userId", "name email");
    if (!post) throw new CustomError("Post not found", 404);

    res.status(200).json({
      status: "success",
      data: post,
    });
  } catch (err) {
    next(err);
  }
};

// Update post
const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!post) throw new CustomError("Post not found", 404);

    res.status(200).json({
      status: "success",
      message: "Post updated successfully",
      data: post,
    });
  } catch (err) {
    next(err);
  }
};

// Delete post
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) throw new CustomError("Post not found", 404);

    res.status(200).json({
      status: "success",
      message: "Post deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { createPost, getAllPosts, getPostById, updatePost, deletePost };
