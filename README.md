# Portfolio & Blog API

这是一个功能完整的 RESTful API，用于管理个人作品集和博客系统。使用 Node.js、Express、MongoDB 和 JWT 身份验证构建。

## 项目简介

本项目是 Web Data Management and Application 课程的综合性顶点项目，实现了以下功能：

- 用户认证和授权（JWT）
- 作品集项目管理（CRUD）
- 博客文章管理（CRUD）
- 评论系统
- 联系表单

## 技术栈

- **后端框架**: Node.js + Express
- **数据库**: MongoDB Atlas（云数据库）
- **ODM**: Mongoose
- **身份验证**: JWT (JSON Web Tokens)
- **密码加密**: bcryptjs
- **安全**: helmet（HTTP 安全头）
- **其他**: dotenv（环境变量管理）、cors（跨域请求）

## 项目结构

```
portfolio-blog-api/
├── config/              # 配置文件
│   └── db.js            # 数据库连接配置
├── controllers/         # 控制器（业务逻辑）
│   ├── userController.js
│   ├── projectController.js
│   ├── blogController.js
│   ├── commentController.js
│   └── contactController.js
├── middleware/          # 中间件
│   ├── auth.js          # 认证中间件
│   └── errorHandler.js  # 错误处理中间件
├── models/              # Mongoose 数据模型
│   ├── User.js
│   ├── Project.js
│   ├── BlogPost.js
│   ├── Comment.js
│   └── Message.js
├── routes/              # 路由定义
│   ├── userRoutes.js
│   ├── projectRoutes.js
│   ├── blogRoutes.js
│   └── contactRoutes.js
├── utils/               # 工具函数
│   └── generateToken.js # JWT 生成工具
├── .env.example         # 环境变量示例
├── .gitignore
├── package.json
├── server.js            # 服务器入口文件
└── README.md
```

## 安装和配置

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd portfolio-blog-api
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

创建 `.env` 文件并填写以下信息：

```env
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=30d
PORT=5000
NODE_ENV=development
```

### 4. 启动服务器

开发模式（使用 nodemon）：
```bash
npm run dev
```

生产模式：
```bash
npm start
```

服务器将运行在 `http://localhost:5000`

## API 端点文档

### 基础 URL
```
http://localhost:5000/api
```

---

### 用户认证 (`/api/users`)

#### 1. 注册新用户
- **URL**: `POST /api/users/register`
- **访问权限**: 公开
- **请求体**:
  ```json
  {
    "username": "your_username",
    "email": "your@email.com",
    "password": "password123"
  }
  ```
- **成功响应**:
  ```json
  {
    "success": true,
    "message": "注册成功",
    "data": {
      "id": "user_id",
      "username": "your_username",
      "email": "your@email.com",
      "token": "jwt_token"
    }
  }
  ```

#### 2. 用户登录
- **URL**: `POST /api/users/login`
- **访问权限**: 公开
- **请求体**:
  ```json
  {
    "email": "your@email.com",
    "password": "password123"
  }
  ```
- **成功响应**:
  ```json
  {
    "success": true,
    "message": "登录成功",
    "data": {
      "id": "user_id",
      "username": "your_username",
      "email": "your@email.com",
      "token": "jwt_token"
    }
  }
  ```

---

### 项目管理 (`/api/projects`)

#### 1. 获取所有项目
- **URL**: `GET /api/projects`
- **访问权限**: 公开
- **成功响应**:
  ```json
  {
    "success": true,
    "count": 2,
    "data": [...]
  }
  ```

#### 2. 获取单个项目
- **URL**: `GET /api/projects/:id`
- **访问权限**: 公开
- **参数**: `id` - 项目 ID

#### 3. 创建新项目
- **URL**: `POST /api/projects`
- **访问权限**: 需要登录（需要 JWT Token）
- **请求头**:
  ```
  Authorization: Bearer <your_jwt_token>
  ```
- **请求体**:
  ```json
  {
    "title": "项目标题",
    "description": "项目描述",
    "imageUrl": "https://example.com/image.jpg",
    "repoUrl": "https://github.com/user/repo",
    "liveUrl": "https://project-demo.com"
  }
  ```

#### 4. 更新项目
- **URL**: `PUT /api/projects/:id`
- **访问权限**: 需要登录
- **请求头**: `Authorization: Bearer <token>`
- **请求体**: 同创建项目

#### 5. 删除项目
- **URL**: `DELETE /api/projects/:id`
- **访问权限**: 需要登录
- **请求头**: `Authorization: Bearer <token>`

---

### 博客管理 (`/api/blog`)

#### 1. 获取所有文章
- **URL**: `GET /api/blog`
- **访问权限**: 公开
- **成功响应**:
  ```json
  {
    "success": true,
    "count": 5,
    "data": [...]
  }
  ```

#### 2. 获取单篇文章（含评论）
- **URL**: `GET /api/blog/:id`
- **访问权限**: 公开
- **参数**: `id` - 文章 ID

#### 3. 创建文章
- **URL**: `POST /api/blog`
- **访问权限**: 需要登录
- **请求头**: `Authorization: Bearer <token>`
- **请求体**:
  ```json
  {
    "title": "文章标题",
    "content": "文章内容..."
  }
  ```

#### 4. 更新文章
- **URL**: `PUT /api/blog/:id`
- **访问权限**: 需要登录 + 必须是作者本人
- **请求头**: `Authorization: Bearer <token>`
- **请求体**: 同创建文章

#### 5. 删除文章
- **URL**: `DELETE /api/blog/:id`
- **访问权限**: 需要登录 + 必须是作者本人
- **请求头**: `Authorization: Bearer <token>`

---

### 评论管理 (`/api/blog/:postId/comments`)

#### 1. 获取文章的所有评论
- **URL**: `GET /api/blog/:postId/comments`
- **访问权限**: 公开
- **参数**: `postId` - 文章 ID

#### 2. 创建评论
- **URL**: `POST /api/blog/:postId/comments`
- **访问权限**: 需要登录
- **请求头**: `Authorization: Bearer <token>`
- **请求体**:
  ```json
  {
    "body": "这是一条评论内容"
  }
  ```

---

### 联系表单 (`/api/contact`)

#### 1. 提交联系表单
- **URL**: `POST /api/contact`
- **访问权限**: 公开
- **请求体**:
  ```json
  {
    "name": "张三",
    "email": "zhangsan@email.com",
    "message": "您好，我想了解..."
  }
  ```

---

## 数据模型

### User（用户）
```javascript
{
  username: String (必填, 唯一),
  email: String (必填, 唯一),
  password: String (必填, 最小长度6, 已加密),
  createdAt: Date (自动生成),
  updatedAt: Date (自动生成)
}
```

### Project（项目）
```javascript
{
  title: String (必填),
  description: String (必填),
  imageUrl: String (可选),
  repoUrl: String (可选),
  liveUrl: String (可选),
  user: ObjectId (关联 User, 必填),
  createdAt: Date,
  updatedAt: Date
}
```

### BlogPost（博客文章）
```javascript
{
  title: String (必填),
  content: String (必填),
  author: ObjectId (关联 User, 必填),
  createdAt: Date,
  updatedAt: Date
}
```

### Comment（评论）
```javascript
{
  body: String (必填),
  author: ObjectId (关联 User, 必填),
  post: ObjectId (关联 BlogPost, 必填),
  createdAt: Date,
  updatedAt: Date
}
```

### Message（留言）
```javascript
{
  name: String (必填),
  email: String (必填),
  message: String (必填),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 身份验证说明

受保护的路由需要在请求头中包含 JWT Token：

```
Authorization: Bearer <your_jwt_token>
```

获取 Token 的方式：
1. 注册新用户（`POST /api/users/register`）
2. 用户登录（`POST /api/users/login`）

响应中会包含 `token` 字段，将其用于后续的受保护请求。

---

## 测试 API

推荐使用以下工具测试 API：

- **Postman**: https://www.postman.com/
- **Thunder Client** (VS Code 插件)
- **Insomnia**: https://insomnia.rest/

### 测试步骤示例：

1. **注册用户**: `POST /api/users/register`
2. **登录获取 Token**: `POST /api/users/login`
3. **复制返回的 token**
4. **创建项目**: `POST /api/projects`（在 Headers 中添加 `Authorization: Bearer <token>`）
5. **获取所有项目**: `GET /api/projects`

---

## 部署

### 部署到 Render (推荐)

1. 在 [Render](https://render.com/) 创建账户
2. 创建新的 Web Service
3. 连接你的 GitHub 仓库
4. 设置环境变量（MONGODB_URI, JWT_SECRET 等）
5. 点击部署

### 部署到 Heroku

```bash
# 安装 Heroku CLI
npm install -g heroku

# 登录 Heroku
heroku login

# 创建应用
heroku create your-app-name

# 设置环境变量
heroku config:set MONGODB_URI=your_connection_string
heroku config:set JWT_SECRET=your_secret

# 部署
git push heroku main
```

---

## 安全特性

✅ 密码使用 bcrypt 加密存储
✅ JWT 用于身份验证
✅ Helmet 设置安全的 HTTP 响应头
✅ 环境变量隐藏敏感信息
✅ CORS 配置允许跨域请求
✅ Mongoose 数据验证
✅ 统一的错误处理

---

## 作者

**学生姓名**: [你的名字]
**课程**: Web Data Management and Application
**项目**: Capstone Project - Portfolio & Blog API

---

## 许可证

MIT License

---

## 支持

如有问题，请联系：[你的邮箱]
