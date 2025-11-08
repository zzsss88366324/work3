// 联系表单控制器
const Message = require('../models/Message');

/**
 * @desc    提交联系表单消息
 * @route   POST /api/contact
 * @access  Public（公开）
 */
exports.submitContactForm = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    // 验证必填字段
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: '请填写所有必填字段',
      });
    }

    // 创建新消息记录
    const newMessage = await Message.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      success: true,
      message: '消息已成功提交，我们会尽快回复您！',
      data: newMessage,
    });
  } catch (error) {
    next(error);
  }
};
