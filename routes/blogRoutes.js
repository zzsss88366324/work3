// 博客路由
const express = require('express');
const router = express.Router();
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/blogController');
const {
  getCommentsByPost,
  createComment,
} = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

/**
 * 路由：GET /api/blog
 * 描述：获取所有博客文章
 * 访问权限：公开
 */
router.get('/', getAllPosts);

/**
 * 路由：GET /api/blog/:id
 * 描述：获取单篇文章（包含评论）
 * 访问权限：公开
 */
router.get('/:id', getPostById);

/**
 * 路由：POST /api/blog
 * 描述：创建新文章
 * 访问权限：需要登录
 */
router.post('/', protect, createPost);

/**
 * 路由：PUT /api/blog/:id
 * 描述：更新文章（仅作者本人）
 * 访问权限：需要登录 + 作者授权
 */
router.put('/:id', protect, updatePost);

/**
 * 路由：DELETE /api/blog/:id
 * 描述：删除文章（仅作者本人）
 * 访问权限：需要登录 + 作者授权
 */
router.delete('/:id', protect, deletePost);

/**
 * 评论相关路由
 */

/**
 * 路由：GET /api/blog/:postId/comments
 * 描述：获取某篇文章的所有评论
 * 访问权限：公开
 */
router.get('/:postId/comments', getCommentsByPost);

/**
 * 路由：POST /api/blog/:postId/comments
 * 描述：为某篇文章创建评论
 * 访问权限：需要登录
 */
router.post('/:postId/comments', protect, createComment);

module.exports = router;
