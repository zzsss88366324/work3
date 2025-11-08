// 评论模型
const mongoose = require('mongoose');

/**
 * 评论 Schema 定义
 * @description 用于博客文章的评论功能
 */
const CommentSchema = new mongoose.Schema(
  {
    // 评论内容
    body: {
      type: String,
      required: [true, '评论内容不能为空'],
      trim: true,
      maxlength: [500, '评论不能超过500个字符'],
    },

    // 评论作者（关联到 User 模型）
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // 引用 User 模型
      required: [true, '评论必须有作者'],
    },

    // 所属文章（关联到 BlogPost 模型）
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'BlogPost', // 引用 BlogPost 模型
      required: [true, '评论必须关联到一篇文章'],
    },
  },
  {
    timestamps: true, // 自动添加创建和更新时间
  }
);

module.exports = mongoose.model('Comment', CommentSchema);
