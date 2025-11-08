// 认证中间件
const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * 保护路由的中间件
 * @description 验证 JWT token 并将用户信息附加到 req 对象上
 */
exports.protect = async (req, res, next) => {
  let token;

  // 检查请求头中是否包含 Authorization 字段，且以 Bearer 开头
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    // 从 "Bearer token" 中提取 token 部分
    token = req.headers.authorization.split(' ')[1];
  }

  // 如果没有 token，返回未授权错误
  if (!token) {
    return res.status(401).json({
      success: false,
      message: '未授权，请先登录',
    });
  }

  try {
    // 验证 token 的有效性并解码
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 根据解码出的用户 ID 查找用户（不包含密码字段）
    req.user = await User.findById(decoded.id).select('-password');

    // 如果找不到用户
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: '用户不存在',
      });
    }

    // 继续执行下一个中间件或路由处理器
    next();
  } catch (error) {
    // Token 无效或过期
    return res.status(401).json({
      success: false,
      message: 'Token 无效或已过期',
    });
  }
};
