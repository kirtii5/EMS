const AttendanceService = require('../services/AttendanceService');

class AttendanceController {
    static async punchIn(req, res, next) {
        try {
            const attendance = await AttendanceService.punchIn(req.user.id);
            res.json(attendance);
        } catch (err) {
            next(err);
        }

    }

    static async punchOut(req, res, next) {
        try {
            const attendance = await AttendanceService.punchOut(req.user.id);
            res.json(attendance);
        } catch (err) {
            next(err);
        }

    }
}

module.exports = AttendanceController;
