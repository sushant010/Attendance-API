const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  studentId: String,
  firstName: String,
  lastName: String,
  phone: String,
  className: String,
  date: String,
  time: String
}, { timestamps: true });

module.exports = mongoose.model('Attendance', AttendanceSchema);