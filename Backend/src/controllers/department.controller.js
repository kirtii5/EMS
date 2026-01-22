const DepartmentService = require('../services/DepartmentService');

class DepartmentController {
    static async create(req, res, next) {
        try {
            const department = await DepartmentService.createDepartment(req.body.name);
            res.status(201).json(department);
        } catch (err) {
            next(err);
        }
    }

    static async list(req, res, next) {
        try {
            const departments = await DepartmentService.getAllDepartments();
            res.json(departments);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = DepartmentController;
