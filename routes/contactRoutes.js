// 联系表单路由
const express = require('express');
const router = express.Router();
const { submitContactForm } = require('../controllers/contactController');

/**
 * 路由：POST /api/contact
 * 描述：提交联系表单
 * 访问权限：公开
 */
router.post('/', submitContactForm);

module.exports = router;
