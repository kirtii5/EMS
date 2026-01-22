const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../../config/db");

const Department = require("./department")(sequelize, DataTypes);
const User = require("./user")(sequelize, DataTypes);
const Attendance = require("./attendance")(sequelize, DataTypes);

Department.hasMany(User, {
  foreignKey: "departmentId",
});

User.belongsTo(Department, {
  foreignKey: "departmentId",
});

User.hasMany(Attendance, {
  foreignKey: "userId"
});

Attendance.belongsTo(User, {
  foreignKey: "userId"
});

sequelize
  .authenticate()
  .then(() => console.log("DB connected"))
  .catch(console.error);

module.exports = {
  sequelize,
  Department,
  User,
  Attendance,
};
