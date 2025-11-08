// 项目路由
const express = require('express');
const router = express.Router();
const {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');
const { protect } = require('../middleware/auth');

/**
 * 路由：GET /api/projects
 * 描述：获取所有项目
 * 访问权限：公开
 */
router.get('/', getAllProjects);

/**
 * 路由：GET /api/projects/:id
 * 描述：获取单个项目
 * 访问权限：公开
 */
router.get('/:id', getProjectById);

/**
 * 路由：POST /api/projects
 * 描述：创建新项目
 * 访问权限：需要登录（使用 protect 中间件保护）
 */
router.post('/', protect, createProject);

/**
 * 路由：PUT /api/projects/:id
 * 描述：更新项目
 * 访问权限：需要登录
 */
router.put('/:id', protect, updateProject);

/**
 * 路由：DELETE /api/projects/:id
 * 描述：删除项目
 * 访问权限：需要登录
 */
router.delete('/:id', protect, deleteProject);

module.exports = router;
