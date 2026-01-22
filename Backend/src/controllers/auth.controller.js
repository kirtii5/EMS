const AuthService = require('../services/AuthService');

class AuthController {
    static async login(req, res, next) {
        try {
            const { email, password } = req.body;

            const result = await AuthService.login(email, password);

            res.json(result);
        } catch (err) {
            next(err);
        }

    }
}

module.exports = AuthController;
