let blogs = require("../data/blogs");

// Get All Blogs
const getBlogs = (req, res) => {
  res.status(200).json(blogs);
};

// Get Blog By ID
const getBlogById = (req, res) => {
  const blog = blogs.find(
    blog => blog.id === parseInt(req.params.id)
  );

  if (!blog) {
    return res.status(404).json({
      message: "Blog not found"
    });
  }

  res.status(200).json(blog);
};

// Create Blog
const createBlog = (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required"
    });
  }

  const newBlog = {
    id: blogs.length + 1,
    title,
    content
  };

  blogs.push(newBlog);

  res.status(201).json({
    message: "Blog created successfully",
    blog: newBlog
  });
};

// Update Blog
const updateBlog = (req, res) => {
  const blog = blogs.find(
    blog => blog.id === parseInt(req.params.id)
  );

  if (!blog) {
    return res.status(404).json({
      message: "Blog not found"
    });
  }

  const { title, content } = req.body;

  blog.title = title || blog.title;
  blog.content = content || blog.content;

  res.status(200).json({
    message: "Blog updated successfully",
    blog
  });
};

// Delete Blog
const deleteBlog = (req, res) => {
  const index = blogs.findIndex(
    blog => blog.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Blog not found"
    });
  }

  blogs.splice(index, 1);

  res.status(200).json({
    message: "Blog deleted successfully"
  });
};

module.exports = {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog
};