// 项目控制器
const Project = require('../models/Project');

/**
 * @desc    获取所有项目
 * @route   GET /api/projects
 * @access  Public（公开）
 */
exports.getAllProjects = async (req, res, next) => {
  try {
    // 查询所有项目，并填充用户信息（仅用户名和邮箱）
    const projects = await Project.find().populate('user', 'username email');

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    获取单个项目
 * @route   GET /api/projects/:id
 * @access  Public（公开）
 */
exports.getProjectById = async (req, res, next) => {
  try {
    // 根据 ID 查找项目
    const project = await Project.findById(req.params.id).populate(
      'user',
      'username email'
    );

    // 如果项目不存在
    if (!project) {
      return res.status(404).json({
        success: false,
        message: '项目未找到',
      });
    }

    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    创建新项目
 * @route   POST /api/projects
 * @access  Private（需要登录）
 */
exports.createProject = async (req, res, next) => {
  try {
    const { title, description, imageUrl, repoUrl, liveUrl } = req.body;

    // 将当前登录用户的 ID 添加到项目数据中
    const project = await Project.create({
      title,
      description,
      imageUrl,
      repoUrl,
      liveUrl,
      user: req.user._id, // 从 protect 中间件获取的用户信息
    });

    res.status(201).json({
      success: true,
      message: '项目创建成功',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    更新项目
 * @route   PUT /api/projects/:id
 * @access  Private（需要登录）
 */
exports.updateProject = async (req, res, next) => {
  try {
    // 查找项目
    let project = await Project.findById(req.params.id);

    // 如果项目不存在
    if (!project) {
      return res.status(404).json({
        success: false,
        message: '项目未找到',
      });
    }

    // 更新项目（使用新数据覆盖，runValidators 确保验证规则生效）
    project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // 返回更新后的文档
      runValidators: true, // 运行验证器
    });

    res.status(200).json({
      success: true,
      message: '项目更新成功',
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    删除项目
 * @route   DELETE /api/projects/:id
 * @access  Private（需要登录）
 */
exports.deleteProject = async (req, res, next) => {
  try {
    // 查找项目
    const project = await Project.findById(req.params.id);

    // 如果项目不存在
    if (!project) {
      return res.status(404).json({
        success: false,
        message: '项目未找到',
      });
    }

    // 删除项目
    await project.deleteOne();

    res.status(200).json({
      success: true,
      message: '项目删除成功',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};
