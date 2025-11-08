// 联系表单消息模型
const mongoose = require('mongoose');

/**
 * 消息 Schema 定义
 * @description 用于存储作品集网站的联系表单提交的消息
 */
const MessageSchema = new mongoose.Schema(
  {
    // 发送者姓名
    name: {
      type: String,
      required: [true, '请提供您的姓名'],
      trim: true,
      maxlength: [50, '姓名不能超过50个字符'],
    },

    // 发送者邮箱
    email: {
      type: String,
      required: [true, '请提供您的邮箱地址'],
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        '请提供有效的邮箱地址',
      ],
    },

    // 消息内容
    message: {
      type: String,
      required: [true, '消息内容不能为空'],
      maxlength: [1000, '消息不能超过1000个字符'],
    },
  },
  {
    timestamps: true, // 自动添加提交时间戳
  }
);

module.exports = mongoose.model('Message', MessageSchema);
