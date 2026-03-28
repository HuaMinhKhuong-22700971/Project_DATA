import bcrypt from "bcryptjs";
import Employee from "../models/Employee.js";
import { validateEmployee } from "../utils/validation.js";

// @route   GET /api/employees
// @access  Public
export const getEmployees = async (req, res) => {
  try {
    // Không trả về password, trả về full data (Dưới frontend sẽ tự filter isactive == 1 cho Guest)
    const employees = await Employee.find().select("-password");
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id).select("-password");
    if (!emp) return res.status(404).json({ message: "Không tìm thấy" });
    res.json(emp);
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};

export const createEmployee = async (req, res) => {
  try {
    const error = validateEmployee(req.body);
    if (error) return res.status(400).json({ message: error });

    const { uname, Employeename, password } = req.body;
    const exists = await Employee.findOne({ uname });
    if (exists) return res.status(400).json({ message: "Tên đăng nhập đã tồn tại" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const emp = await Employee.create({
      uname,
      Employeename,
      password: hashedPassword,
      isactive: 1
    });
    res.status(201).json({ _id: emp._id, uname: emp.uname, Employeename: emp.Employeename });
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { uname, Employeename, password } = req.body;
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: "Không tìm thấy" });

    if (uname && uname !== emp.uname) {
        const uRegex = /^[a-zA-Z][a-zA-Z0-9]{3,7}$/;
        if(!uRegex.test(uname)) return res.status(400).json({message: "Tên đăng nhập (uname) phải từ 4-8 ký tự, chỉ gồm chữ và số, bắt đầu bằng chữ cái"});
        const duplicate = await Employee.findOne({ uname, _id: { $ne: emp._id } });
        if (duplicate) return res.status(400).json({ message: "Tên đăng nhập (uname) đã có người lấy" });
        emp.uname = uname;
    }

    emp.Employeename = Employeename || emp.Employeename;
    
    if (password) {
      if (password.length < 6) return res.status(400).json({ message: "Mật khẩu phải từ 6 ký tự" });
      const salt = await bcrypt.genSalt(10);
      emp.password = await bcrypt.hash(password, salt);
    }
    
    await emp.save();
    res.json({ _id: emp._id, uname: emp.uname, Employeename: emp.Employeename });
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server", error: err.message });
  }
};

export const toggleEmployeeStatus = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: "Không tìm thấy" });
    
    emp.isactive = emp.isactive === 1 ? 0 : 1;
    await emp.save();
    res.json({ message: "Thay đổi trạng thái thành công", isactive: emp.isactive });
  } catch (err) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};
