import { useEffect, useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const { isAuthenticated } = useAuth();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ task_name: "", description: "" });
  const [formError, setFormError] = useState("");

  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
    } catch (err) {
      setError("Không thể tải danh sách");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const openCreateModal = () => {
    setModalMode("create");
    setFormData({ task_name: "", description: "" });
    setFormError("");
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setModalMode("edit");
    setCurrentId(task._id);
    setFormData({ task_name: task.task_name, description: task.description || "" });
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
        await api.post("/tasks", formData);
        alert("Thêm công việc thành công! Hệ thống đã tự gán bạn vào mục assigned_by.");
      } else {
        await api.put(`/tasks/${currentId}`, formData);
        alert("Cập nhật thành công!");
      }
      fetchTasks();
      closeModal();
    } catch (err) {
      setFormError(err.response?.data?.message || "Đã xảy ra lỗi");
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 1 ? 2 : 1;
    const confirmMsg = newStatus === 2 ? "Xác nhận chuyển sang trạng thái Đã Xong (2)?" : "Xác nhận chuyển về trạng thái Đang xử lý (1)?";
    if (!confirm(confirmMsg)) return;
    try {
      await api.put(`/tasks/${task._id}`, { status: newStatus });
      alert("Đã Cập nhật trạng thái thành công!");
      fetchTasks();
    } catch (err) {
      alert("Lỗi cập nhật trạng thái");
    }
  };

  const handleSoftDelete = async (task) => {
    if (!confirm("Cảnh báo: Bạn có chắc muốn XÓA MỀM công việc này (status = 0)?")) return;
    try {
      await api.patch(`/tasks/${task._id}/delete`);
      alert("Đã xóa công việc khỏi danh sách hiển thị.");
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Lỗi xóa công việc");
    }
  };

  return (
    <main>
      <header className="page-header">
        <h1>Quản lý Công Việc (Tasks)</h1>
        {isAuthenticated && (
          <button onClick={openCreateModal}>Thêm Công Việc Mới</button>
        )}
      </header>

      {error && <p className="error">{error}</p>}

      <table className="data-table">
        <thead>
          <tr>
            <th>Tiêu đề (task_name)</th>
            <th>Mô tả (description)</th>
            <th>Đường dẫn tĩnh (slug)</th>
            <th>Trạng thái (status)</th>
            <th>Người tạo (assigned_by)</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task._id}>
              <td>{task.task_name}</td>
              {/* Giấu description nếu Guest - Yêu cầu trang 2 mục A */}
              <td>{isAuthenticated ? task.description : <span style={{color: '#999', fontStyle: 'italic'}}>Bị ẩn vì chưa đăng nhập</span>}</td>
              <td>{task.slug}</td>
              <td>
                <span style={{
                  padding: '4px 8px', borderRadius: '4px', fontSize: '12px',
                  background: task.status === 1 ? '#e0e7ff' : '#dcfce7',
                  color: task.status === 1 ? '#4338ca' : '#15803d'
                }}>
                  {task.status === 1 ? "Processing (1)" : "Finished (2)"}
                </span>
              </td>
              <td>{task.assigned_by?.Employeename} ({task.assigned_by?.uname})</td>
              <td>
                {isAuthenticated && (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="secondary-btn" onClick={() => openEditModal(task)}>Sửa</button>
                    <button className="secondary-btn" onClick={() => handleToggleStatus(task)}>
                      {task.status === 1 ? "Check Xong" : "Làm Lại"}
                    </button>
                    <button className="secondary-btn" style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }} onClick={() => handleSoftDelete(task)}>
                      Xóa
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
          {tasks.length === 0 && (
            <tr><td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>Chưa có công việc nào (hoặc các việc đã bị xóa mềm stt=0).</td></tr>
          )}
        </tbody>
      </table>

      {isModalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <section className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{modalMode === "create" ? "Thêm Mới Công Việc" : "Sửa Thông Tin Công Việc"}</h2>
            <form onSubmit={handleSubmit} className="form">
              <input
                placeholder="Tiêu đề công việc (task_name)"
                value={formData.task_name}
                onChange={(e) => setFormData({ ...formData, task_name: e.target.value })}
              />
              <textarea
                placeholder="Nội dung mô tả (description)"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows="4"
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
export default TasksPage;
