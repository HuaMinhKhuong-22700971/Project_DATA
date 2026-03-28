import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Employee from "../models/Employee.js";
import { validateEmployee } from "../utils/validation.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// @desc    Register new employee / user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res) => {
  try {
    const error = validateEmployee(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const { uname, Employeename, password } = req.body;

    const employeeExists = await Employee.findOne({ uname });
    if (employeeExists) {
      return res.status(400).json({ message: "Tên đăng nhập đã tồn tại" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const employee = await Employee.create({
      uname,
      Employeename,
      password: hashedPassword
    });

    res.status(201).json({
      _id: employee.id,
      uname: employee.uname,
      Employeename: employee.Employeename,
      token: generateToken(employee._id)
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};

// @desc    Authenticate employee
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res) => {
  try {
    const { uname, password } = req.body;
    
    if (!uname || !password) {
      return res.status(400).json({ message: "Vui lòng nhập tên đăng nhập và mật khẩu" });
    }

    const employee = await Employee.findOne({ uname });

    if (employee && (await bcrypt.compare(password, employee.password))) {
      if (employee.isactive === 0) {
        return res.status(401).json({ message: "Tài khoản (Employee) đã bị vô hiệu hóa" });
      }

      res.json({
        _id: employee.id,
        uname: employee.uname,
        Employeename: employee.Employeename,
        token: generateToken(employee._id)
      });
    } else {
      res.status(401).json({ message: "Sai tên đăng nhập hoặc mật khẩu" });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};
