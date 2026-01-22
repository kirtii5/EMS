const { Department } = require('../models');
const AppError = require('../utils/AppError');

class DepartmentService {
    static async createDepartment(name) {
        if (!name) {
            throw new AppError('Department name is required', 400);
        }

        const existing = await Department.findOne({ where: { name } });
        if (existing) {
            throw new AppError('Department already exists', 400);
        }

        return Department.create({ name });
    }

    static async getAllDepartments() {
        return Department.findAll({
            attributes: ['id', 'name']
        });
    }
}

module.exports = DepartmentService;
