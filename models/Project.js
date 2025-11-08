// 项目模型
const mongoose = require('mongoose');

/**
 * 项目 Schema 定义
 * @description 用于展示个人作品集中的项目
 */
const ProjectSchema = new mongoose.Schema(
  {
    // 项目标题
    title: {
      type: String,
      required: [true, '请提供项目标题'],
      trim: true,
      maxlength: [100, '标题不能超过100个字符'],
    },

    // 项目描述
    description: {
      type: String,
      required: [true, '请提供项目描述'],
      maxlength: [1000, '描述不能超过1000个字符'],
    },

    // 项目图片 URL（可选）
    imageUrl: {
      type: String,
      default: '', // 默认为空字符串
    },

    // 代码仓库 URL（可选）
    repoUrl: {
      type: String,
      default: '',
    },

    // 在线演示 URL（可选）
    liveUrl: {
      type: String,
      default: '',
    },

    // 项目所属用户（关联到 User 模型）
    user: {
      type: mongoose.Schema.Types.ObjectId, // MongoDB ObjectId 类型
      ref: 'User', // 引用 User 模型
      required: [true, '项目必须关联一个用户'],
    },
  },
  {
    timestamps: true, // 自动添加创建和更新时间
  }
);

module.exports = mongoose.model('Project', ProjectSchema);
