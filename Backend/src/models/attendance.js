module.exports = (sequelize, DataTypes) => {
    const Attendance = sequelize.define(
        'Attendance',
        {
            id: {
                type: DataTypes.UUID,
                primaryKey: true,
                defaultValue: DataTypes.UUIDV4
            },

            date: {
                type: DataTypes.DATEONLY,
                allowNull: false
            },

            punchIn: {
                type: DataTypes.DATE,
                allowNull: true
            },

            punchOut: {
                type: DataTypes.DATE,
                allowNull: true
            },

            totalHours: {
                type: DataTypes.FLOAT,
                allowNull: true
            }
        },
        {
            tableName: 'Attendances',
            timestamps: true
        }
    );

    return Attendance;
};
