// 主服务器文件
// 导入依赖包
const express = require('express');
const dotenv = require('dotenv');
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// 导入路由
const userRoutes = require('./routes/userRoutes');
const projectRoutes = require('./routes/projectRoutes');
const blogRoutes = require('./routes/blogRoutes');
const contactRoutes = require('./routes/contactRoutes');

// 加载环境变量
dotenv.config();

// 连接到数据库
connectDB();

// 创建 Express 应用
const app = express();

// ========== 中间件配置 ==========

// helmet：设置安全的 HTTP 响应头
app.use(helmet());

// CORS：允许跨域请求（前端可能部署在不同的域名）
app.use(cors());

// Body Parser：解析 JSON 请求体
app.use(express.json());

// Body Parser：解析 URL 编码的请求体
app.use(express.urlencoded({ extended: false }));

// ========== API 路由 ==========

/**
 * 欢迎路由
 * GET /
 * 用于测试服务器是否正常运行
 */
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '欢迎使用 Portfolio & Blog API 🚀',
    version: '1.0.0',
    endpoints: {
      users: '/api/users',
      projects: '/api/projects',
      blog: '/api/blog',
      contact: '/api/contact',
    },
  });
});

// 用户路由：/api/users
app.use('/api/users', userRoutes);

// 项目路由：/api/projects
app.use('/api/projects', projectRoutes);

// 博客路由：/api/blog
app.use('/api/blog', blogRoutes);

// 联系表单路由：/api/contact
app.use('/api/contact', contactRoutes);

// ========== 错误处理中间件 ==========
// 必须在所有路由之后注册
app.use(errorHandler);

// ========== 启动服务器 ==========

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT} - 环境: ${process.env.NODE_ENV || 'development'}`);
});

// 导出 app（用于测试）
module.exports = app;
