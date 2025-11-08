// 博客文章控制器
const BlogPost = require('../models/BlogPost');
const Comment = require('../models/Comment');

/**
 * @desc    获取所有博客文章
 * @route   GET /api/blog
 * @access  Public（公开）
 */
exports.getAllPosts = async (req, res, next) => {
  try {
    // 查询所有博客文章，并填充作者的用户名和邮箱
    const posts = await BlogPost.find()
      .populate('author', 'username email')
      .sort({ createdAt: -1 }); // 按创建时间降序排序（最新的在前）

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    获取单篇博客文章（包含评论）
 * @route   GET /api/blog/:id
 * @access  Public（公开）
 */
exports.getPostById = async (req, res, next) => {
  try {
    // 查找文章并填充作者信息
    const post = await BlogPost.findById(req.params.id).populate(
      'author',
      'username email'
    );

    // 如果文章不存在
    if (!post) {
      return res.status(404).json({
        success: false,
        message: '文章未找到',
      });
    }

    // 查找该文章的所有评论，并填充评论作者信息
    const comments = await Comment.find({ post: req.params.id })
      .populate('author', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        post,
        comments,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    创建博客文章
 * @route   POST /api/blog
 * @access  Private（需要登录）
 */
exports.createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    // 创建新文章，关联到当前登录用户
    const post = await BlogPost.create({
      title,
      content,
      author: req.user._id, // 从 protect 中间件获取的用户 ID
    });

    // 填充作者信息后返回
    await post.populate('author', 'username email');

    res.status(201).json({
      success: true,
      message: '文章创建成功',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    更新博客文章
 * @route   PUT /api/blog/:id
 * @access  Private（需要登录且必须是作者本人）
 */
exports.updatePost = async (req, res, next) => {
  try {
    // 查找文章
    let post = await BlogPost.findById(req.params.id);

    // 如果文章不存在
    if (!post) {
      return res.status(404).json({
        success: false,
        message: '文章未找到',
      });
    }

    // 检查当前登录用户是否是文章作者
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: '无权限：只有作者本人可以编辑文章',
      });
    }

    // 更新文章
    post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // 返回更新后的文档
      runValidators: true, // 运行验证器
    }).populate('author', 'username email');

    res.status(200).json({
      success: true,
      message: '文章更新成功',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    删除博客文章
 * @route   DELETE /api/blog/:id
 * @access  Private（需要登录且必须是作者本人）
 */
exports.deletePost = async (req, res, next) => {
  try {
    // 查找文章
    const post = await BlogPost.findById(req.params.id);

    // 如果文章不存在
    if (!post) {
      return res.status(404).json({
        success: false,
        message: '文章未找到',
      });
    }

    // 检查当前登录用户是否是文章作者
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: '无权限：只有作者本人可以删除文章',
      });
    }

    // 删除文章
    await post.deleteOne();

    // 同时删除该文章的所有评论
    await Comment.deleteMany({ post: req.params.id });

    res.status(200).json({
      success: true,
      message: '文章删除成功',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};
