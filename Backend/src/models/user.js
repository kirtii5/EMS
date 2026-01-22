const PasswordService = require('../utils/PasswordService');

module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define(
        'User',
        {
            id: {
                type: DataTypes.UUID,
                primaryKey: true,
                defaultValue: DataTypes.UUIDV4
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false
            },
            phone: {
                type: DataTypes.STRING
            },
            role: {
                type: DataTypes.ENUM('admin', 'employee'),
                allowNull: false
            },
            status: {
                type: DataTypes.ENUM('active', 'inactive'),
                defaultValue: 'active'
            },
            joiningDate: {
                type: DataTypes.DATEONLY,
                allowNull: false
            }
        },
        {
            tableName: 'Users',
            timestamps: true,
            hooks: {
                beforeCreate: async (user) => {
                    if (user.password) {
                        user.password = await PasswordService.hash(user.password);
                    }
                },
                beforeUpdate: async (user) => {
                    if (user.changed('password')) {
                        user.password = await PasswordService.hash(user.password);
                    }
                }
            }
        }
    );

    return User;
};
