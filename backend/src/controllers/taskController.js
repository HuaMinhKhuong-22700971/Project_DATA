import Task from "../models/Task.js";
import { validateTask } from "../utils/validation.js";

const generateSlug = (title) => {
  return title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
};

// @route   GET /api/tasks
export const getTasks = async (req, res) => {
  try {
    // Không trả về các record có status là 0 (deleted)
    const tasks = await Task.find({ status: { $ne: 0 } }).populate("assigned_by", "Employeename uname");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("assigned_by", "Employeename uname");
    if (!task) return res.status(404).json({ message: "Không tìm thấy" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};

export const createTask = async (req, res) => {
  try {
    const error = validateTask(req.body);
    if (error) return res.status(400).json({ message: error });

    const { task_name, description } = req.body;
    let baseSlug = generateSlug(task_name);
    let slug = baseSlug;
    
    // Slug uniqueness fallback
    let duplicate = await Task.findOne({ slug });
    let count = 1;
    while (duplicate) {
      slug = `${baseSlug}-${count}`;
      duplicate = await Task.findOne({ slug });
      count++;
    }

    const task = await Task.create({
      task_name,
      slug,
      description,
      status: 1, // Default 1-processing
      assigned_by: req.user._id // Gán thẳng ObjectId người dùng đang login (yêu cầu đề)
    });

    res.status(201).json(await task.populate("assigned_by", "Employeename uname"));
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server", error: err.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Không tìm thấy" });

    if (req.body.task_name && req.body.task_name !== task.task_name) {
      task.task_name = req.body.task_name;
      let baseSlug = generateSlug(req.body.task_name);
      let slug = baseSlug;
      let duplicate = await Task.findOne({ slug, _id: { $ne: task._id } });
      let count = 1;
      while (duplicate) {
        slug = `${baseSlug}-${count}`;
        duplicate = await Task.findOne({ slug, _id: { $ne: task._id } });
        count++;
      }
      task.slug = slug;
    }

    task.description = req.body.description !== undefined ? req.body.description : task.description;
    task.status = req.body.status !== undefined ? req.body.status : task.status;

    await task.save();
    res.json(await task.populate("assigned_by", "Employeename uname"));
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server", error: err.message });
  }
};

// @desc    Soft delete task (Update status to 0)
export const softDeleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Không tìm thấy" });

    task.status = 0; // 0-deleted
    await task.save();
    res.json({ message: "Chuyển dữ liệu vào thùng rác (Status 0)", status: task.status });
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};
