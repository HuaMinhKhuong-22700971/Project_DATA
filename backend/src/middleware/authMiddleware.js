import jwt from "jsonwebtoken";
import Employee from "../models/Employee.js";

export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      req.user = await Employee.findById(decoded.id).select("-password");
      if (!req.user || req.user.isactive === 0) {
        return res.status(401).json({ message: "Tài khoản bị khóa hoặc không tồn tại" });
      }
      
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: "Không có quyền truy cập, token hết hạn hoặc không hợp lệ" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Không có quyền truy cập, không tìm thấy token" });
  }
};