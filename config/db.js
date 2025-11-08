// 数据库配置文件
const mongoose = require('mongoose');

/**
 * 连接到 MongoDB 数据库
 * @description 使用 Mongoose 连接到 MongoDB Atlas 云数据库
 */
const connectDB = async () => {
  try {
    // 使用环境变量中的连接字符串连接数据库
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      // 这些选项确保使用新的 URL 解析器和统一拓扑
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // 连接成功后打印信息
    console.log(`MongoDB 已连接: ${conn.connection.host}`);
  } catch (error) {
    // 如果连接失败，打印错误信息并退出程序
    console.error(`数据库连接错误: ${error.message}`);
    process.exit(1); // 退出进程，状态码 1 表示失败
  }
};

module.exports = connectDB;
