const service = require('../services/attendance.service');

exports.markAttendance = async (req, res) => {
  try {
    const { id, firstName, lastName, phone, className } = req.body;

    const now = new Date();

    const entry = await service.createAttendance({
      studentId: id,
      firstName,
      lastName,
      phone,
      className,
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString()
    });

    res.json({
      status: "success",
      data: entry
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAttendance = async (req, res) => {
  const data = await service.getAllAttendance();
  res.json(data);
};