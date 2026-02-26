const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Research', 'Machine Learning', 'Hardware', 'Web', 'Other'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    longDescription: {
      type: String,
      maxlength: [5000, 'Long description cannot exceed 5000 characters'],
    },
    image: {
      type: String,
      default: '/images/projects/default.jpg',
    },
    technologies: [{
      type: String,
      trim: true,
    }],
    links: {
      github: String,
      live: String,
      paper: String,
      demo: String,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Ongoing', 'Archived'],
      default: 'In Progress',
    },
    date: {
      type: String,
    },
    order: {
      type: Number,
      default: 0,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Generate slug from title before saving
projectSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

// Index for faster queries
projectSchema.index({ category: 1, featured: -1 });
projectSchema.index({ slug: 1 });

module.exports = mongoose.model('Project', projectSchema);
