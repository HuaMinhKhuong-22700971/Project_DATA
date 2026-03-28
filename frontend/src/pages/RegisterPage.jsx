import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [formData, setFormData] = useState({ uname: "", Employeename: "", password: "" });
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData.uname, formData.Employeename, formData.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Lỗi tạo tài khoản");
    }
  };

  return (
    <div className="auth-page">
      <h2>Đăng Ký Employee</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Tên đăng nhập (uname, 4-8 ký tự, bắt đầu bằng chữ)" value={formData.uname} onChange={e => setFormData({ ...formData, uname: e.target.value })} required />
        <input placeholder="Tên hiển thị (Employeename)" value={formData.Employeename} onChange={e => setFormData({ ...formData, Employeename: e.target.value })} required />
        <input type="password" placeholder="Mật khẩu" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
        <button type="submit">Đăng ký & Đăng nhập ngay</button>
      </form>
    </div>
  );
};
export default RegisterPage;