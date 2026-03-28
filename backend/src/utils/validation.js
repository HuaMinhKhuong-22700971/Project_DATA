export const validateEmployee = (data) => {
  const { uname, Employeename, password } = data;
  if (!uname || !Employeename || !password) {
    return "Vui lòng điền đầy đủ các trường yêu cầu";
  }
  // uname: 4-8 chars, alphanumeric, starts with letter
  const unameRegex = /^[a-zA-Z][a-zA-Z0-9]{3,7}$/;
  if (!unameRegex.test(uname)) {
    return "Tên đăng nhập (uname) phải từ 4-8 ký tự, chỉ gồm chữ và số, bắt đầu bằng chữ cái";
  }

  if (password.length < 6) {
    return "Mật khẩu phải từ 6 ký tự trở lên";
  }

  return null;
};

export const validateTask = (data) => {
  const { task_name, description } = data;
  if (!task_name) {
    return "Tiêu đề công việc là bắt buộc";
  }
  if (!description) {
    return "Mô tả công việc là bắt buộc";
  }
  return null;
};
