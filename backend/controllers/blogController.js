import Blog from '../models/Blog.js';
import slugify from 'slugify';

// @desc    Get all blogs
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = { isPublished: true };

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } },
      ];
    }

    const blogs = await Blog.find(query).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get blog by slug
// @route   GET /api/blogs/:slug
// @access  Public
export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (blog) {
      res.json(blog);
    } else {
      res.status(404).json({ message: 'Blog post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a blog post
// @route   POST /api/blogs
// @access  Private/Admin
export const createBlog = async (req, res) => {
  try {
    const { title, category, shortDescription, content, featuredImage, readTime, author } = req.body;

    const slug = slugify(title, { lower: true, strict: true }) + '-' + Date.now();

    const blog = new Blog({
      title,
      slug,
      category,
      shortDescription,
      content,
      featuredImage: featuredImage || 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
      readTime: readTime || '5 min read',
      author: author || { name: 'GrowVanta Team', role: 'Social Strategist' },
    });

    const createdBlog = await blog.save();
    res.status(201).json(createdBlog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a blog post
// @route   PUT /api/blogs/:id
// @access  Private/Admin
export const updateBlog = async (req, res) => {
  try {
    const { title, category, shortDescription, content, featuredImage, readTime, isPublished } = req.body;
    const blog = await Blog.findById(req.params.id);

    if (blog) {
      blog.title = title || blog.title;
      if (title && title !== blog.title) {
        blog.slug = slugify(title, { lower: true, strict: true }) + '-' + Date.now();
      }
      blog.category = category || blog.category;
      blog.shortDescription = shortDescription || blog.shortDescription;
      blog.content = content || blog.content;
      blog.featuredImage = featuredImage || blog.featuredImage;
      blog.readTime = readTime || blog.readTime;
      if (isPublished !== undefined) blog.isPublished = isPublished;

      const updatedBlog = await blog.save();
      res.json(updatedBlog);
    } else {
      res.status(404).json({ message: 'Blog post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a blog post
// @route   DELETE /api/blogs/:id
// @access  Private/Admin
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (blog) {
      await blog.deleteOne();
      res.json({ message: 'Blog post removed' });
    } else {
      res.status(404).json({ message: 'Blog post not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
