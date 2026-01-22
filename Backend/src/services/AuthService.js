const { User } = require('../models');
const PasswordService = require('../utils/PasswordService');
const JwtService = require('../utils/JwtService');
const AppError = require('../utils/AppError');

class AuthService {
    static async login(email, password) {
        const user = await User.findOne({ where: { email } });

        if (!user) {
            throw new AppError('Invalid credentials', 400);
        }

        if (user.status !== 'active') {
            throw new AppError('Account is inactive', 403);
        }

        const isPasswordValid = await PasswordService.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            throw new AppError('Invalid credentials', 400);
        }

        const token = JwtService.sign({
            userId: user.id,
            role: user.role
        });

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        };
    }
}

module.exports = AuthService;
