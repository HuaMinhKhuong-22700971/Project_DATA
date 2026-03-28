import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  task_name: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String
  },
  status: {
    type: Number,
    enum: [0, 1, 2], // 1=processing, 2=finished, 0=deleted
    default: 1
  },
  assigned_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  }
});

const Task = mongoose.model("Task", taskSchema);
export default Task;
