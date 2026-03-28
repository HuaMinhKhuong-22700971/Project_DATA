import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Quản lý Công Việc & Nhân Viên</Link>
      </div>
      <div className="navbar-menu">
        <Link to="/employees">Nhân viên</Link>
        <Link to="/tasks">Công việc</Link>

        {isAuthenticated ? (
          <>
            <span className="navbar-user">Hello, {user?.username}</span>
            <button onClick={handleLogout} className="logout-btn">
              Đăng xuất
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Đăng nhập</Link>
            <Link to="/register">Đăng ký</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;