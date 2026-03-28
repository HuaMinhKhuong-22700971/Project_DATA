import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  uname: {
    type: String,
    required: true,
    unique: true
  },
  Employeename: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  isactive: {
    type: Number, // 1 = Active, 0 = Inactive
    default: 1
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

const Employee = mongoose.model("Employee", employeeSchema);
export default Employee;
