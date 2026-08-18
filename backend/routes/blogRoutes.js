import express from 'express';
import {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  getMyBlogs,
  getAllUsers,
  getDashboardStats,
} from '../controllers/blogController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getBlogs);
router.get('/:id', getBlogById);

// Protected routes
router.post('/', protect, createBlog);
router.put('/:id', protect, updateBlog);
router.delete('/:id', protect, deleteBlog);
router.get('/my/blogs', protect, getMyBlogs);

// Admin routes
router.get('/admin/users', protect, admin, getAllUsers);
router.get('/admin/stats', protect, admin, getDashboardStats);

export default router;
