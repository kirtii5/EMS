const { User } = require('../models');
const AppError = require('../utils/AppError');

class UserService {
    static async createUser(data) {
        const {
            name,
            email,
            password,
            role,
            departmentId,
            joiningDate
        } = data;

        if (!['admin', 'employee'].includes(role)) {
            throw new AppError('Invalid role', 400);
        }

        const user = await User.create({
            name,
            email,
            password,
            role,
            departmentId,
            joiningDate
        });

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            departmentId: user.departmentId,
            joiningDate: user.joiningDate,
            status: user.status
        };
    }

    static async listEmployees({ page = 1, limit = 10, search = '' }) {
        const offset = (page - 1) * limit;

        const { rows, count } = await User.findAndCountAll({
            where: {
                role: 'employee'
            },
            include: {
                model: require('../models').Department,
                attributes: ['id', 'name']
            },
            attributes: { exclude: ['password'] },
            limit,
            offset
        });

        return {
            total: count,
            page,
            data: rows
        };
    }

    static async updateStatus(userId, status) {
        if (!['active', 'inactive'].includes(status)) {
            throw new AppError('Invalid status', 400);
        }

        const user = await User.findByPk(userId);
        if (!user) {
            throw new AppError('User not found', 404);
        }

        user.status = status;
        await user.save();

        return { id: user.id, status: user.status };
    }

}

module.exports = UserService;
