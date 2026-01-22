const { Attendance, sequelize } = require('../models');
const AttendancePolicy = require('../domain/AttendancePolicy');
const AppError = require("../utils/AppError")

class AttendanceService {
    static async punchIn(userId) {
        const today = new Date().toISOString().split('T')[0];

        return sequelize.transaction(async (t) => {
            const attendance = await Attendance.findOne({
                where: { userId, date: today },
                transaction: t
            });

            if (!AttendancePolicy.canPunchIn(attendance)) {
                throw new AppError('Already punched in today', 400);
            }

            if (!attendance) {
                return Attendance.create(
                    {
                        userId,
                        date: today,
                        punchIn: new Date()
                    },
                    { transaction: t }
                );
            }

            attendance.punchIn = new Date();
            await attendance.save({ transaction: t });
            return attendance;
        });
    }

    static async punchOut(userId) {
        const today = new Date().toISOString().split('T')[0];

        return sequelize.transaction(async (t) => {
            const attendance = await Attendance.findOne({
                where: { userId, date: today },
                transaction: t
            });

            if (!AttendancePolicy.canPunchOut(attendance)) {
                throw new AppError('Cannot punch out', 400);
            }

            attendance.punchOut = new Date();

            const diffMs = attendance.punchOut - attendance.punchIn;
            attendance.totalHours = diffMs / (1000 * 60 * 60);

            await attendance.save({ transaction: t });
            return attendance;
        });
    }
}

module.exports = AttendanceService;
