import mongoose from "mongoose";

const blogSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    summary: { type: String, required: true },
    content: { type: String, required: true }, // Markdown or HTML content
    author: { type: String, required: true },
    tags: [{ type: String }],
    published: { type: Boolean, default: false },
    coverImage: { type: String },
  },
  {
    timestamps: true,
  }
);

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
