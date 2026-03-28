import { useEffect, useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

const EmployeesPage = () => {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const { isAuthenticated } = useAuth();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ uname: "", Employeename: "", password: "" });
  const [formError, setFormError] = useState("");

  const fetchEmployees = async () => {
    try {
      const { data } = await api.get("/employees");
      // Mức Public (không đăng nhập) chỉ hiển thị nhân viên isactive == 1 (Yêu cầu đề B)
      const displayData = isAuthenticated ? data : data.filter(e => e.isactive === 1);
      setEmployees(displayData);
    } catch (err) {
      setError("Không thể tải danh sách nhân viên");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [isAuthenticated]);

  const openCreateModal = () => {
    setModalMode("create");
    setFormData({ uname: "", Employeename: "", password: "" });
    setFormError("");
    setIsModalOpen(true);
  };

  const openEditModal = (emp) => {
    setModalMode("edit");
    setCurrentId(emp._id);
    setFormData({ uname: emp.uname, Employeename: emp.Employeename, password: "" }); // Blank password unless typed
    setFormError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    try {
      if (modalMode === "create") {
        await api.post("/employees", formData);
        alert("Thêm nhân viên thành công!");
      } else {
        const payload = { uname: formData.uname, Employeename: formData.Employeename };
        if (formData.password) payload.password = formData.password; // only pass password if changed
        await api.put(`/employees/${currentId}`, payload);
        alert("Cập nhật thông tin thành công!");
      }
      fetchEmployees();
      closeModal();
    } catch (err) {
      setFormError(err.response?.data?.message || "Đã xảy ra lỗi hệ thống");
    }
  };

  const handleToggleStatus = async (emp) => {
    const actionName = emp.isactive === 1 ? "ẨN" : "HIỆN";
    if (!confirm(`Xác nhận: Bạn có chắc muốn ${actionName} nhân viên này?`)) return;
    try {
      await api.patch(`/employees/${emp._id}/status`);
      alert(`Đã hoàn tất thao tác ${actionName}!`);
      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.message || "Lỗi thay đổi trạng thái");
    }
  };

  return (
    <main>
      <header className="page-header">
        <h1>Quản lý Nhân Viên (Employees)</h1>
        {isAuthenticated && (
          <button onClick={openCreateModal}>Thêm Nhân Viên Mới</button>
        )}
      </header>

      {error && <p className="error">{error}</p>}

      <table className="data-table">
        <thead>
          <tr>
            <th>Tên đăng nhập (uname)</th>
            <th>Tên nhân viên (Employeename)</th>
            {isAuthenticated && <th>Trạng thái (isactive)</th>}
            {isAuthenticated && <th>Thao tác</th>}
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp._id}>
              <td>{emp.uname}</td>
              <td>{emp.Employeename}</td>
              {isAuthenticated && (
                <td>
                  <span style={{
                    padding: '4px 8px', borderRadius: '4px', fontSize: '12px',
                    background: emp.isactive === 1 ? '#dcfce7' : '#fee2e2',
                    color: emp.isactive === 1 ? '#15803d' : '#991b1b'
                  }}>
                    {emp.isactive === 1 ? "Đang Hoạt Động (1)" : "Đã Ẩn (0)"}
                  </span>
                </td>
              )}
              {isAuthenticated && (
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="secondary-btn" onClick={() => openEditModal(emp)}>Sửa</button>
                    <button className="secondary-btn" onClick={() => handleToggleStatus(emp)}>
                      {emp.isactive === 1 ? "Ẩn đi" : "Hiển thị"}
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
          {employees.length === 0 && (
            <tr><td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>Chưa có nhân viên nào.</td></tr>
          )}
        </tbody>
      </table>

      {isModalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <section className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{modalMode === "create" ? "Thêm Nhân Viên" : "Sửa Nhân Viên"}</h2>
            <form onSubmit={handleSubmit} className="form">
              <input
                placeholder="Tên đăng nhập (uname)"
                value={formData.uname}
                onChange={(e) => setFormData({ ...formData, uname: e.target.value })}
              />
              <input
                placeholder="Tên nhân viên (Employeename)"
                value={formData.Employeename}
                onChange={(e) => setFormData({ ...formData, Employeename: e.target.value })}
              />
              <input
                type="password"
                placeholder={modalMode === "edit" ? "Mật khẩu mới (bỏ trống nếu không đổi)" : "Mật khẩu (password)"}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              
              {formError && <p className="error">{formError}</p>}
              
              <div className="actions">
                <button type="submit">Lưu Cập Nhật</button>
                <button type="button" className="secondary-btn" onClick={closeModal}>Hủy</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
};
export default EmployeesPage;
