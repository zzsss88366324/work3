// 用户控制器
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

/**
 * @desc    注册新用户
 * @route   POST /api/users/register
 * @access  Public（公开）
 */
exports.register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    // 验证所有必填字段
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: '请提供用户名、邮箱和密码',
      });
    }

    // 检查用户是否已存在
    const userExists = await User.findOne({ $or: [{ email }, { username }] });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: '用户名或邮箱已被使用',
      });
    }

    // 创建新用户（密码会在模型的 pre-save 中间件中自动加密）
    const user = await User.create({
      username,
      email,
      password,
    });

    // 生成 JWT token
    const token = generateToken(user._id);

    // 返回成功响应
    res.status(201).json({
      success: true,
      message: '注册成功',
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        token, // JWT token
      },
    });
  } catch (error) {
    next(error); // 将错误传递给错误处理中间件
  }
};

/**
 * @desc    用户登录
 * @route   POST /api/users/login
 * @access  Public（公开）
 */
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 验证必填字段
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: '请提供邮箱和密码',
      });
    }

    // 查找用户（包含密码字段）
    const user = await User.findOne({ email }).select('+password');

    // 如果用户不存在
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '邮箱或密码错误',
      });
    }

    // 验证密码是否匹配
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: '邮箱或密码错误',
      });
    }

    // 生成 JWT token
    const token = generateToken(user._id);

    // 返回成功响应
    res.status(200).json({
      success: true,
      message: '登录成功',
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        token, // JWT token
      },
    });
  } catch (error) {
    next(error); // 将错误传递给错误处理中间件
  }
};
