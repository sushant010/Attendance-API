const express = require('express');
const router = express.Router();

const controller = require('../controllers/attendance.controller');

router.post('/attendance', controller.markAttendance);
router.get('/attendance', controller.getAttendance);

module.exports = router;