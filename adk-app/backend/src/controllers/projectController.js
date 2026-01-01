import asyncHandler from "express-async-handler";
import Project from "../models/projectModel.js";

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private/Admin
const createProject = asyncHandler(async (req, res) => {
  const { title, description, client, steps } = req.body;

  const project = await Project.create({
    title,
    description,
    client,
    steps: steps || ["Kickoff", "Development", "Review", "Delivery"],
  });

  if (project) {
    res.status(201).json(project);
  } else {
    res.status(400);
    throw new Error("Invalid project data");
  }
});

// @desc    Get projects
// @route   GET /api/projects
// @access  Private
const getProjects = asyncHandler(async (req, res) => {
  let projects;
  if (req.user.isAdmin) {
    projects = await Project.find({}).populate("client", "name email");
  } else {
    projects = await Project.find({ client: req.user._id });
  }
  res.json(projects);
});

// @desc    Get project by ID
// @route   GET /api/projects/:id
// @access  Private
const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id).populate(
    "client",
    "name email"
  );

  if (project) {
    // Check access rights
    if (
      req.user.isAdmin ||
      project.client._id.toString() === req.user._id.toString()
    ) {
      res.json(project);
    } else {
      res.status(401);
      throw new Error("Not authorized to view this project");
    }
  } else {
    res.status(404);
    throw new Error("Project not found");
  }
});

// @desc    Update project (Status, Steps, Deliverables)
// @route   PUT /api/projects/:id
// @access  Private/Admin
const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    project.title = req.body.title || project.title;
    project.description = req.body.description || project.description;
    project.status = req.body.status || project.status;
    project.currentStep = req.body.currentStep !== undefined ? req.body.currentStep : project.currentStep;
    
    // Simple array updates for now (replace)
    if (req.body.steps) project.steps = req.body.steps;
    if (req.body.deliverables) project.deliverables = req.body.deliverables;
    if (req.body.invoices) project.invoices = req.body.invoices;

    const updatedProject = await project.save();
    res.json(updatedProject);
  } else {
    res.status(404);
    throw new Error("Project not found");
  }
});

export { createProject, getProjects, getProjectById, updateProject };
