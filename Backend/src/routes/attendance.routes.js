const express = require('express');
const AttendanceController = require('../controllers/attendance.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { requireEmployee } = require('../middlewares/role.middleware');

const router = express.Router();

router.post('/punch-in', authMiddleware, requireEmployee, AttendanceController.punchIn);
router.post('/punch-out', authMiddleware, requireEmployee, AttendanceController.punchOut);

module.exports = router;
