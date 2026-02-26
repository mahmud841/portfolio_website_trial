const express = require('express');
const Project = require('../models/Project');

const router = express.Router();

// GET /api/projects - Get all projects
router.get('/', async (req, res) => {
  try {
    const { category, featured, status, page = 1, limit = 10 } = req.query;
    
    const query = {};
    if (category && category !== 'All') query.category = category;
    if (featured === 'true') query.featured = true;
    if (status) query.status = status;
    
    const projects = await Project.find(query)
      .sort({ featured: -1, order: 1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Project.countDocuments(query);

    res.json({
      status: 200,
      data: projects,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to fetch projects',
    });
  }
});

// GET /api/projects/featured - Get featured projects
router.get('/featured', async (req, res) => {
  try {
    const projects = await Project.find({ featured: true })
      .sort({ order: 1, createdAt: -1 })
      .limit(6);

    res.json({
      status: 200,
      data: projects,
    });
  } catch (error) {
    console.error('Get featured projects error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to fetch featured projects',
    });
  }
});

// GET /api/projects/:slug - Get single project by slug
router.get('/:slug', async (req, res) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug });
    
    if (!project) {
      return res.status(404).json({
        status: 404,
        message: 'Project not found',
      });
    }

    // Increment view count
    project.views += 1;
    await project.save();

    res.json({
      status: 200,
      data: project,
    });
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to fetch project',
    });
  }
});

// POST /api/projects - Create new project (for admin)
router.post('/', async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();

    res.status(201).json({
      status: 201,
      message: 'Project created successfully',
      data: project,
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to create project',
    });
  }
});

// PUT /api/projects/:id - Update project (for admin)
router.put('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        status: 404,
        message: 'Project not found',
      });
    }

    res.json({
      status: 200,
      message: 'Project updated successfully',
      data: project,
    });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to update project',
    });
  }
});

// DELETE /api/projects/:id - Delete project (for admin)
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        status: 404,
        message: 'Project not found',
      });
    }

    res.json({
      status: 200,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to delete project',
    });
  }
});

module.exports = router;
