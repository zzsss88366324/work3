# MongoDB Atlas 数据库设置指南

## 什么是 MongoDB Atlas？

MongoDB Atlas 是 MongoDB 官方提供的云数据库服务，提供**永久免费**的套餐（512MB 存储空间），足够用于学习和小型项目。

---

## 📝 完整设置步骤

### 第一步：创建 MongoDB Atlas 账户

1. **访问 MongoDB Atlas 官网**
   - 网址：https://www.mongodb.com/cloud/atlas/register

2. **注册账户**
   - 使用邮箱注册（推荐使用 Gmail）
   - 或者使用 Google 账户直接登录
   - 填写基本信息（名字、姓氏、密码）

3. **验证邮箱**
   - 检查邮箱收件箱
   - 点击验证链接

---

### 第二步：创建免费集群（Cluster）

1. **选择套餐**
   - 登录后会看到 "Create a deployment" 页面
   - 选择 **FREE** 套餐（M0 Sandbox）
   - ⚠️ 确保选择的是 **FREE**，不要选付费套餐

2. **选择云服务商和区域**
   - **Provider**（云服务商）：选择 `AWS`、`Google Cloud` 或 `Azure`（任选一个）
   - **Region**（区域）：
     - 推荐选择离你最近的区域
     - 中国用户推荐：Singapore (新加坡) 或 Tokyo (东京)
     - 北美用户：US East (N. Virginia)

3. **命名集群**
   - **Cluster Name**：可以保持默认名称 `Cluster0`
   - 或者自定义名称，如 `PortfolioBlog`

4. **点击 "Create Deployment"**
   - 等待 1-3 分钟，集群创建中...
   - 完成后会看到绿色的 "Active" 状态

---

### 第三步：创建数据库用户

集群创建完成后，会弹出安全设置窗口：

1. **创建数据库用户**
   - **Username**（用户名）：输入一个用户名，例如 `admin` 或 `dbUser`
   - **Password**（密码）：点击 "Autogenerate Secure Password" 自动生成
   - ⚠️ **重要**：复制并保存这个密码！你待会需要用到
   - 或者自己设置一个密码（建议使用简单的，比如 `123456`，仅用于学习）

2. **点击 "Create User"**

---

### 第四步：设置网络访问

1. **添加 IP 地址**
   - 在 "Where would you like to connect from?" 部分
   - 选择 **"My Local Environment"**
   - 点击 **"Add My Current IP Address"**（添加当前 IP）

2. **允许所有 IP 访问（推荐用于开发）**
   - 点击 "Add IP Address"
   - 在 "Access List Entry" 输入：`0.0.0.0/0`
   - Description（描述）：填写 `Allow all IPs` 或 `开发环境`
   - 点击 "Add Entry"
   - ⚠️ 注意：这样设置允许任何 IP 访问，仅用于开发和学习

3. **点击 "Finish and Close"**

---

### 第五步：获取连接字符串

1. **返回 Database 页面**
   - 点击左侧菜单的 "Database"
   - 你会看到你的集群（Cluster0）

2. **点击 "Connect" 按钮**
   - 在集群卡片上找到 "Connect" 按钮

3. **选择连接方式**
   - 选择 **"Drivers"**（驱动程序）
   - Driver 选择：**Node.js**
   - Version 选择：**5.5 or later**（或最新版本）

4. **复制连接字符串**
   - 你会看到类似这样的字符串：
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   - 点击 "Copy" 复制整个字符串

---

### 第六步：配置你的项目

1. **打开项目的 `.env.example` 文件**

2. **复制并重命名为 `.env`**
   ```bash
   cp .env.example .env
   ```

3. **编辑 `.env` 文件**
   - 粘贴你刚才复制的连接字符串
   - **重要**：将 `<password>` 替换为你刚才创建用户时的密码
   - 添加数据库名称

**示例：**

假设：
- 用户名：`admin`
- 密码：`abc123456`（你自己设置的密码）
- 连接字符串：`mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

**修改后的 .env 文件：**

```env
# MongoDB 连接字符串
MONGODB_URI=mongodb+srv://admin:abc123456@cluster0.xxxxx.mongodb.net/portfolio-blog?retryWrites=true&w=majority

# JWT 密钥
JWT_SECRET=my_super_secret_key_for_jwt_12345

# JWT 过期时间
JWT_EXPIRE=30d

# 服务器端口
PORT=5000

# Node 环境
NODE_ENV=development
```

⚠️ **注意事项：**
- 将 `<password>` 替换为你的实际密码
- 在 `.mongodb.net/` 后面添加 `portfolio-blog`（这是数据库名称）
- 不要有空格
- 密码中如果有特殊字符（如 @、#、%），需要进行 URL 编码

---

## 🎯 快速验证

完成设置后，启动你的项目：

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

如果看到以下信息，说明连接成功：
```
MongoDB 已连接: cluster0.xxxxx.mongodb.net
服务器运行在端口 5000 - 环境: development
```

---

## 🔍 查看数据库内容

1. **返回 MongoDB Atlas**
2. **点击 "Browse Collections"**
3. **查看你的数据库和集合**
   - 当你创建第一个用户或项目后，会自动创建集合
   - 你可以在这里看到所有存储的数据

---

## 📸 可视化界面截图提示

如果你在设置过程中遇到困难，可以参考以下关键步骤：

1. **注册页面**：填写邮箱和密码
2. **选择 FREE 套餐**：确保选择 M0 (Free)
3. **创建用户**：设置用户名和密码
4. **网络访问**：添加 0.0.0.0/0
5. **连接字符串**：选择 Drivers → Node.js

---

## ❓ 常见问题

### 1. 连接失败：Authentication failed
**原因**：密码错误
**解决**：
- 检查 `.env` 文件中的密码是否正确
- 确保没有多余的空格
- 如果密码有特殊字符，需要 URL 编码

### 2. 连接失败：Connection timeout
**原因**：IP 地址未添加到白名单
**解决**：
- 进入 MongoDB Atlas → Network Access
- 添加 IP 地址 `0.0.0.0/0`

### 3. 找不到 .env 文件
**解决**：
```bash
cp .env.example .env
```
然后编辑 `.env` 文件

### 4. 密码中有特殊字符怎么办？
需要进行 URL 编码：
- `@` → `%40`
- `#` → `%23`
- `%` → `%25`
- 等等

或者重新创建用户，使用简单的密码（只包含字母和数字）

---

## 🎓 完整示例

**我的 MongoDB Atlas 设置：**
- 用户名：`portfolioUser`
- 密码：`Pass1234`
- 集群名：`Cluster0`
- 区域：Singapore

**我的 .env 文件：**
```env
MONGODB_URI=mongodb+srv://portfolioUser:Pass1234@cluster0.abcd123.mongodb.net/portfolio-blog?retryWrites=true&w=majority
JWT_SECRET=super_secret_key_abc123
JWT_EXPIRE=30d
PORT=5000
NODE_ENV=development
```

---

## 💡 提示

1. **免费套餐限制**：
   - 存储空间：512MB
   - 足够存储几千条记录
   - 对于学习项目完全够用

2. **数据安全**：
   - 不要将 `.env` 文件上传到 GitHub
   - `.gitignore` 已经配置好，会自动忽略

3. **多个项目**：
   - 一个 MongoDB Atlas 账户可以创建多个免费集群
   - 或者在同一个集群中创建多个数据库

---

## 🆘 需要帮助？

如果你在设置过程中遇到任何问题，可以：
1. 查看 MongoDB Atlas 官方文档
2. 截图你遇到的错误信息
3. 检查控制台的错误提示

祝你设置成功！🎉
