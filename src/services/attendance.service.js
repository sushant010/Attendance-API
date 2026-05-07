const Attendance = require('../models/attendance.model');

exports.createAttendance = async (data) => {
  return await Attendance.create(data);
};

exports.getAllAttendance = async () => {
  return await Attendance.find().sort({ createdAt: -1 });
};