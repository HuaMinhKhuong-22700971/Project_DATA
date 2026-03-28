import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Employee from "./models/Employee.js";
import Task from "./models/Task.js";
import connectDB from "./config/db.js";

dotenv.config();

const seedDB = async () => {
  try {
    await connectDB();
    console.log("🛠 Đang kết nối DB và xóa dữ liệu cũ (nếu có)...");
    await User.deleteMany();
    await Employee.deleteMany();
    await Task.deleteMany();

    // 1. Tạo User Admin
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("123456", salt);
    const admin = await User.create({
      username: "admin",
      password: hashedPassword
    });
    console.log("✅ Đã tạo tài khoản mẫu: User: [admin] | Pass: [123456]");

    // 2. Tạo Employees
    const emp1 = await Employee.create({ name: "Nguyễn Văn A", position: "Trưởng phòng", status: "active", createdBy: admin._id });
    const emp2 = await Employee.create({ name: "Trần Thị B", position: "Nhân viên IT", status: "active", createdBy: admin._id });
    const emp3 = await Employee.create({ name: "Lê Văn C", position: "Thực tập sinh", status: "inactive", createdBy: admin._id });
    console.log("✅ Đã tạo 3 Nhân viên mẫu.");

    // 3. Tạo Tasks
    await Task.create({ title: "Setup Môi trường Docker", description: "Cấu hình Docker Compose cho toàn bộ fullstack app", assignee: emp2._id, createdBy: admin._id });
    await Task.create({ title: "Cải thiện giao diện React", description: "Design lại UI bằng CSS Glassmorphism", assignee: emp1._id, createdBy: admin._id });
    await Task.create({ title: "Viết logic Xóa Mềm", description: "Xử lý logic Ẩn/Hiện bằng mongoose", assignee: emp2._id, createdBy: admin._id });
    await Task.create({ title: "Task chưa giao", description: "Cần tìm người làm gấp", assignee: null, createdBy: admin._id });
    console.log("✅ Đã tạo 4 Công việc mẫu.");

    console.log("🎉 Khởi tạo Database thành công rực rỡ!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Lỗi khi Seed Data:", err);
    process.exit(1);
  }
};

seedDB();
