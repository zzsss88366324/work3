// JWT Token 生成工具
const jwt = require('jsonwebtoken');

/**
 * 生成 JWT Token
 * @param {String} id - 用户 ID
 * @returns {String} 生成的 JWT token
 * @description 使用用户 ID 生成一个 JWT，包含过期时间
 */
const generateToken = (id) => {
  return jwt.sign(
    { id }, // payload（负载）：包含用户 ID
    process.env.JWT_SECRET, // 密钥：用于签名
    {
      expiresIn: process.env.JWT_EXPIRE || '30d', // 过期时间：默认 30 天
    }
  );
};

module.exports = generateToken;
