// 用户模型
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * 用户 Schema 定义
 * @description 用于博客作者和管理员的用户账户
 */
const UserSchema = new mongoose.Schema(
  {
    // 用户名
    username: {
      type: String,
      required: [true, '请提供用户名'], // 必填字段
      unique: true, // 唯一约束，不能重复
      trim: true, // 自动去除首尾空格
      minlength: [3, '用户名至少需要3个字符'],
    },

    // 邮箱地址
    email: {
      type: String,
      required: [true, '请提供邮箱地址'],
      unique: true, // 邮箱不能重复
      lowercase: true, // 自动转换为小写
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, // 邮箱格式验证
        '请提供有效的邮箱地址',
      ],
    },

    // 密码（已加密）
    password: {
      type: String,
      required: [true, '请提供密码'],
      minlength: [6, '密码至少需要6个字符'],
      select: false, // 查询时默认不返回密码字段（安全考虑）
    },
  },
  {
    timestamps: true, // 自动添加 createdAt 和 updatedAt 时间戳
  }
);

/**
 * 中间件：在保存用户前加密密码
 * @description 使用 bcrypt 对密码进行哈希加密
 */
UserSchema.pre('save', async function (next) {
  // 如果密码没有被修改，跳过加密步骤
  if (!this.isModified('password')) {
    next();
  }

  // 生成盐（salt），复杂度为 10
  const salt = await bcrypt.genSalt(10);
  // 使用盐对密码进行哈希加密
  this.password = await bcrypt.hash(this.password, salt);
});

/**
 * 实例方法：验证密码是否匹配
 * @param {String} enteredPassword - 用户输入的密码
 * @returns {Boolean} 密码是否匹配
 */
UserSchema.methods.matchPassword = async function (enteredPassword) {
  // 使用 bcrypt 比较明文密码和加密后的密码
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
