// 错误处理中间件

/**
 * 全局错误处理中间件
 * @description 捕获所有错误并返回统一格式的 JSON 响应
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // 打印错误堆栈到控制台（仅用于开发调试）
  console.error(err);

  // Mongoose 错误：格式错误的 ObjectId
  if (err.name === 'CastError') {
    const message = '资源未找到';
    error = { message, statusCode: 404 };
  }

  // Mongoose 错误：重复键错误（unique 约束）
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const message = `该${field}已存在，请使用其他${field}`;
    error = { message, statusCode: 400 };
  }

  // Mongoose 错误：验证错误
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
    error = { message, statusCode: 400 };
  }

  // 返回错误响应
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || '服务器错误',
  });
};

module.exports = errorHandler;
