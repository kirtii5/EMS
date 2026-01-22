const RolePolicy = require('../domain/RolePolicy');

const requireAdmin = (req, res, next) => {
    if (!RolePolicy.isAdmin(req.user)) {
        return res.status(403).json({ message: 'Admin access required' });
    }
    next();
};

const requireEmployee = (req, res, next) => {
    if (!RolePolicy.isEmployee(req.user)) {
        return res.status(403).json({ message: 'Employee access required' });
    }
    next();
};

module.exports = {
    requireAdmin,
    requireEmployee
};
