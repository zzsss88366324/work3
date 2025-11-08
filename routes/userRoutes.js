// 用户路由
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/userController');

/**
 * 路由：POST /api/users/register
 * 描述：注册新用户
 * 访问权限：公开
 */
router.post('/register', register);

/**
 * 路由：POST /api/users/login
 * 描述：用户登录
 * 访问权限：公开
 */
router.post('/login', login);

module.exports = router;
