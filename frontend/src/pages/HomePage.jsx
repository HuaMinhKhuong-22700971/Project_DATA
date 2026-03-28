import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <main className="homepage">
      <h1>Hệ Thống Quản Lý</h1>
      <p>Chọn chức năng bạn muốn làm việc, hệ thống cung cấp giao diện quản trị phân quyền đầy đủ bảo mật.</p>
      
      <div className="actions">
        <Link to="/employees">
          <button>Quản lý Nhân viên</button>
        </Link>
        <Link to="/tasks">
          <button className="secondary-btn">Quản lý Công việc</button>
        </Link>
      </div>
    </main>
  );
};

export default HomePage;
