import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const LoginPage = () => {
  const [uname, setUname] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(uname, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Lỗi đăng nhập");
    }
  };

  return (
    <div className="auth-page">
      <h2>Đăng Nhập Hệ Thống</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Tên đăng nhập (uname)" value={uname} onChange={e => setUname(e.target.value)} required />
        <input type="password" placeholder="Mật khẩu" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">Đăng Nhập</button>
      </form>
      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        <Link to="/register">Cấp mới tài khoản Employee ban đầu</Link>
      </p>
    </div>
  );
};
export default LoginPage;