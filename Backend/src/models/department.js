module.exports = (sequelize, DataTypes) => {
    const Department = sequelize.define(
        'Department',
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
            isActive: {
                type: DataTypes.BOOLEAN,
                defaultValue: true
            }
        },
        {
            tableName: 'Departments',
            timestamps: true
        }
    );

    return Department;
};
