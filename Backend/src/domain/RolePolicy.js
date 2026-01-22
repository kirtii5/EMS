class RolePolicy {
    static isAdmin(user) {
        return user.role === 'admin';
    }

    static isEmployee(user) {
        return user.role === 'employee';
    }

    static canManageEmployees(user) {
        return this.isAdmin(user);
    }

    static canViewReports(user) {
        return this.isAdmin(user);
    }

    static canPunchAttendance(user) {
        return this.isEmployee(user);
    }
}

module.exports = RolePolicy;
