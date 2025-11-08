// 评论控制器
const Comment = require('../models/Comment');
const BlogPost = require('../models/BlogPost');

/**
 * @desc    获取某篇文章的所有评论
 * @route   GET /api/blog/:postId/comments
 * @access  Public（公开）
 */
exports.getCommentsByPost = async (req, res, next) => {
  try {
    // 查找该文章的所有评论
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'username email') // 填充评论作者信息
      .sort({ createdAt: -1 }); // 按时间降序排序

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    为某篇文章创建评论
 * @route   POST /api/blog/:postId/comments
 * @access  Private（需要登录）
 */
exports.createComment = async (req, res, next) => {
  try {
    const { body } = req.body;

    // 检查文章是否存在
    const post = await BlogPost.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: '文章未找到',
      });
    }

    // 创建评论
    const comment = await Comment.create({
      body,
      author: req.user._id, // 当前登录用户
      post: req.params.postId, // 关联的文章 ID
    });

    // 填充作者信息后返回
    await comment.populate('author', 'username email');

    res.status(201).json({
      success: true,
      message: '评论创建成功',
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};
