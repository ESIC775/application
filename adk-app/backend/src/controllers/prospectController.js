import asyncHandler from "express-async-handler";
import Prospect from "../models/prospectModel.js";

// @desc    Create a new prospect (Lead)
// @route   POST /api/prospects
// @access  Public
const createProspect = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  const prospect = await Prospect.create({
    name,
    email,
    message,
  });

  if (prospect) {
    res.status(201).json(prospect);
  } else {
    res.status(400);
    throw new Error("Invalid prospect data");
  }
});

// @desc    Get all prospects
// @route   GET /api/prospects
// @access  Private/Admin
const getProspects = asyncHandler(async (req, res) => {
  const prospects = await Prospect.find({}).sort({ createdAt: -1 });
  res.json(prospects);
});

// @desc    Update prospect status
// @route   PUT /api/prospects/:id
// @access  Private/Admin
const updateProspectStatus = asyncHandler(async (req, res) => {
  const prospect = await Prospect.findById(req.params.id);

  if (prospect) {
    prospect.status = req.body.status || prospect.status;
    const updatedProspect = await prospect.save();
    res.json(updatedProspect);
  } else {
    res.status(404);
    throw new Error("Prospect not found");
  }
});

export { createProspect, getProspects, updateProspectStatus };
