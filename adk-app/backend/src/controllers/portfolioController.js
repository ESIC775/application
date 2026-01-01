import asyncHandler from "express-async-handler";
import Portfolio from "../models/portfolioModel.js";

// @desc    Get all portfolio items
// @route   GET /api/portfolio
// @access  Public
const getPortfolioItems = asyncHandler(async (req, res) => {
  const items = await Portfolio.find({}).sort({ displayOrder: 1 });
  res.json(items);
});

// @desc    Get single portfolio item
// @route   GET /api/portfolio/:id
// @access  Public
const getPortfolioItemById = asyncHandler(async (req, res) => {
  const item = await Portfolio.findById(req.params.id);
  if (item) {
    res.json(item);
  } else {
    res.status(404);
    throw new Error("Item not found");
  }
});

// @desc    Create a portfolio item
// @route   POST /api/portfolio
// @access  Private/Admin
const createPortfolioItem = asyncHandler(async (req, res) => {
  const { title, description, category, image, tags, displayOrder } = req.body;

  const item = new Portfolio({
    title,
    description,
    category,
    image,
    tags,
    displayOrder,
  });

  const createdItem = await item.save();
  res.status(201).json(createdItem);
});

// @desc    Update a portfolio item
// @route   PUT /api/portfolio/:id
// @access  Private/Admin
const updatePortfolioItem = asyncHandler(async (req, res) => {
  const { title, description, category, image, tags, displayOrder } = req.body;

  const item = await Portfolio.findById(req.params.id);

  if (item) {
    item.title = title;
    item.description = description;
    item.category = category;
    item.image = image;
    item.tags = tags;
    item.displayOrder = displayOrder;

    const updatedItem = await item.save();
    res.json(updatedItem);
  } else {
    res.status(404);
    throw new Error("Item not found");
  }
});

// @desc    Delete a portfolio item
// @route   DELETE /api/portfolio/:id
// @access  Private/Admin
const deletePortfolioItem = asyncHandler(async (req, res) => {
  const item = await Portfolio.findById(req.params.id);

  if (item) {
    await item.deleteOne();
    res.json({ message: "Item removed" });
  } else {
    res.status(404);
    throw new Error("Item not found");
  }
});

export {
  getPortfolioItems,
  getPortfolioItemById,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
};
