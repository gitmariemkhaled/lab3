const Post = require("../models/posts");

//  Create post
const createPost = async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


//  Get all posts (with pagination)
const getAllPosts = async (req, res) => {
  try {
    
    const { page = 1, limit = 10 } = req.query;

    
    const skip = (page - 1) * limit;

    
    const postsPromise = Post.find()
      .populate("userId", "name email") 
      .skip(Number(skip))
      .limit(Number(limit))
      .sort({ createdAt: -1 }); 

    
    const totalPromise = Post.countDocuments();

    
    const [posts, total] = await Promise.all([postsPromise, totalPromise]);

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
    res.status(500).json({ error: err.message });
  }
};


//  Get post by ID
const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("userId", "name email");
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Delete post
const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  Update post
const updatePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } 
    );
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { createPost, getAllPosts, getPostById, deletePost,updatePost };
