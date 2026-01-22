const UserService = require('../services/UserService');

class UserController {
    static async createUser(req, res, next) {
        try {
            const user = await UserService.createUser(req.body);
            res.status(201).json(user);
        } catch (err) {
            next(err);
        }
    }

    static async listEmployees(req, res, next) {
        try {
            const result = await UserService.listEmployees(req.query);
            res.json(result);
        } catch (err) {
            next(err);
        }
    }

    static async updateStatus(req, res, next) {
        try {
            const result = await UserService.updateStatus(
                req.params.id,
                req.body.status
            );
            res.json(result);
        } catch (err) {
            next(err);
        }
    }

}

module.exports = UserController;
