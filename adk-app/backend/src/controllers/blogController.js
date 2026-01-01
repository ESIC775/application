import asyncHandler from "express-async-handler";
import Blog from "../models/blogModel.js";

// @desc    Get all blog posts
// @route   GET /api/blog
// @access  Public
const getBlogPosts = asyncHandler(async (req, res) => {
  const posts = await Blog.find({}).sort({ createdAt: -1 });
  res.json(posts);
});

// @desc    Get single blog post
// @route   GET /api/blog/:id
// @access  Public
const getBlogPostById = asyncHandler(async (req, res) => {
  const post = await Blog.findById(req.params.id);
  if (post) {
    res.json(post);
  } else {
    res.status(404);
    throw new Error("Post not found");
  }
});

// @desc    Create a blog post
// @route   POST /api/blog
// @access  Private/Admin
const createBlogPost = asyncHandler(async (req, res) => {
  const { title, summary, content, author, tags, published, coverImage } =
    req.body;

  const post = new Blog({
    title,
    summary,
    content,
    author,
    tags,
    published,
    coverImage,
  });

  const createdPost = await post.save();
  res.status(201).json(createdPost);
});

// @desc    Update a blog post
// @route   PUT /api/blog/:id
// @access  Private/Admin
const updateBlogPost = asyncHandler(async (req, res) => {
  const { title, summary, content, author, tags, published, coverImage } =
    req.body;

  const post = await Blog.findById(req.params.id);

  if (post) {
    post.title = title;
    post.summary = summary;
    post.content = content;
    post.author = author;
    post.tags = tags;
    post.published = published;
    post.coverImage = coverImage;

    const updatedPost = await post.save();
    res.json(updatedPost);
  } else {
    res.status(404);
    throw new Error("Post not found");
  }
});

// @desc    Delete a blog post
// @route   DELETE /api/blog/:id
// @access  Private/Admin
const deleteBlogPost = asyncHandler(async (req, res) => {
  const post = await Blog.findById(req.params.id);

  if (post) {
    await post.deleteOne();
    res.json({ message: "Post removed" });
  } else {
    res.status(404);
    throw new Error("Post not found");
  }
});

export {
  getBlogPosts,
  getBlogPostById,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
};
