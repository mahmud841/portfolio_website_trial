const express = require('express');
const BlogPost = require('../models/BlogPost');

const router = express.Router();

// GET /api/blog - Get all blog posts
router.get('/', async (req, res) => {
  try {
    const { tag, featured, published = 'true', page = 1, limit = 10 } = req.query;
    
    const query = {};
    if (published === 'true') query.published = true;
    if (featured === 'true') query.featured = true;
    if (tag) query.tags = { $in: [tag] };
    
    const posts = await BlogPost.find(query)
      .select('-content') // Exclude content for list view
      .sort({ featured: -1, publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await BlogPost.countDocuments(query);

    res.json({
      status: 200,
      data: posts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get blog posts error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to fetch blog posts',
    });
  }
});

// GET /api/blog/featured - Get featured blog posts
router.get('/featured', async (req, res) => {
  try {
    const posts = await BlogPost.find({ featured: true, published: true })
      .select('-content')
      .sort({ publishedAt: -1 })
      .limit(3);

    res.json({
      status: 200,
      data: posts,
    });
  } catch (error) {
    console.error('Get featured posts error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to fetch featured posts',
    });
  }
});

// GET /api/blog/tags - Get all unique tags
router.get('/tags', async (req, res) => {
  try {
    const tags = await BlogPost.distinct('tags', { published: true });
    
    res.json({
      status: 200,
      data: tags.sort(),
    });
  } catch (error) {
    console.error('Get tags error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to fetch tags',
    });
  }
});

// GET /api/blog/:slug - Get single blog post by slug
router.get('/:slug', async (req, res) => {
  try {
    const post = await BlogPost.findOne({ 
      slug: req.params.slug,
      published: true,
    });
    
    if (!post) {
      return res.status(404).json({
        status: 404,
        message: 'Blog post not found',
      });
    }

    // Increment view count
    post.views += 1;
    await post.save();

    res.json({
      status: 200,
      data: post,
    });
  } catch (error) {
    console.error('Get blog post error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to fetch blog post',
    });
  }
});

// POST /api/blog - Create new blog post (for admin)
router.post('/', async (req, res) => {
  try {
    const post = new BlogPost(req.body);
    await post.save();

    res.status(201).json({
      status: 201,
      message: 'Blog post created successfully',
      data: post,
    });
  } catch (error) {
    console.error('Create blog post error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to create blog post',
    });
  }
});

// PUT /api/blog/:id - Update blog post (for admin)
router.put('/:id', async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!post) {
      return res.status(404).json({
        status: 404,
        message: 'Blog post not found',
      });
    }

    res.json({
      status: 200,
      message: 'Blog post updated successfully',
      data: post,
    });
  } catch (error) {
    console.error('Update blog post error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to update blog post',
    });
  }
});

// DELETE /api/blog/:id - Delete blog post (for admin)
router.delete('/:id', async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({
        status: 404,
        message: 'Blog post not found',
      });
    }

    res.json({
      status: 200,
      message: 'Blog post deleted successfully',
    });
  } catch (error) {
    console.error('Delete blog post error:', error);
    res.status(500).json({
      status: 500,
      message: 'Failed to delete blog post',
    });
  }
});

module.exports = router;
