// 博客文章模型
const mongoose = require('mongoose');

/**
 * 博客文章 Schema 定义
 * @description 用于博客系统的文章内容
 */
const BlogPostSchema = new mongoose.Schema(
  {
    // 文章标题
    title: {
      type: String,
      required: [true, '请提供文章标题'],
      trim: true,
      maxlength: [200, '标题不能超过200个字符'],
    },

    // 文章内容
    content: {
      type: String,
      required: [true, '请提供文章内容'],
    },

    // 文章作者（关联到 User 模型）
    author: {
      type: mongoose.Schema.Types.ObjectId, // MongoDB ObjectId 类型
      ref: 'User', // 引用 User 模型
      required: [true, '文章必须有作者'],
    },
  },
  {
    timestamps: true, // 自动添加 createdAt 和 updatedAt 字段
  }
);

module.exports = mongoose.model('BlogPost', BlogPostSchema);
