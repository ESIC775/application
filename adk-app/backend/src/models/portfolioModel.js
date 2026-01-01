import mongoose from "mongoose";

const portfolioSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true }, // e.g., 'Data Science', 'Development'
    image: { type: String, required: true },
    tags: [{ type: String }],
    displayOrder: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

const Portfolio = mongoose.model("Portfolio", portfolioSchema);

export default Portfolio;
