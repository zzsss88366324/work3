# GitHub 上传指南

你的项目已经在本地 Git 仓库中准备好了！现在需要上传到 GitHub。

## 方法一：使用命令行（推荐）

### 步骤 1：在 GitHub 网站上确认仓库已创建

1. 访问：https://github.com/zzsss88366324/blog
2. 如果仓库不存在，点击右上角的 "+" → "New repository"
   - Repository name: `blog`
   - 保持其他选项默认
   - **不要**勾选 "Initialize this repository with a README"
   - 点击 "Create repository"

### 步骤 2：配置 Git 身份验证

**选项 A：使用 SSH（推荐）**

如果你已经配置了 SSH 密钥，使用：
```bash
git remote add origin git@github.com:zzsss88366324/blog.git
git branch -M main
git push -u origin main
```

**选项 B：使用 Personal Access Token**

1. **生成 Token**：
   - 访问：https://github.com/settings/tokens
   - 点击 "Generate new token" → "Generate new token (classic)"
   - Note: 填写 `blog-api-upload`
   - Expiration: 选择 `30 days`
   - 勾选 `repo` 权限
   - 点击 "Generate token"
   - **复制并保存这个 token**（只会显示一次）

2. **使用 Token 推送**：
```bash
# 添加远程仓库（使用 token）
git remote add origin https://github.com/zzsss88366324/blog.git
git branch -M main

# 推送时会要求输入用户名和密码
# Username: zzsss88366324
# Password: 粘贴你刚才复制的 token
git push -u origin main
```

---

## 方法二：使用 GitHub Desktop（最简单）

1. **下载 GitHub Desktop**：https://desktop.github.com/
2. **安装并登录** GitHub 账户
3. **添加本地仓库**：
   - File → Add Local Repository
   - 选择项目文件夹：`/Users/zishen/Desktop/未命名文件夹/4`
4. **发布仓库**：
   - 点击 "Publish repository"
   - Name: `blog`
   - Description: `Portfolio & Blog API`
   - 点击 "Publish Repository"

---

## 方法三：手动上传（不推荐）

如果以上方法都不行，可以直接在 GitHub 网页上传文件：

1. 访问：https://github.com/zzsss88366324/blog
2. 点击 "uploading an existing file"
3. 将所有文件拖拽到网页中
4. 填写 commit 信息并提交

---

## 验证上传成功

上传成功后，访问：
https://github.com/zzsss88366324/blog

你应该能看到所有项目文件！

---

## 下一步：部署到云平台

项目上传到 GitHub 后，你可以部署到：
- **Render**（推荐，免费）
- **Heroku**
- **Railway**

详细步骤请参考 `README.md` 中的部署章节。
