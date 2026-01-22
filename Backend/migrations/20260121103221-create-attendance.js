module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Attendances', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('uuid_generate_v4()'),
        primaryKey: true,
        allowNull: false
      },

      userId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },

      punchIn: {
        type: Sequelize.DATE,
        allowNull: true
      },

      punchOut: {
        type: Sequelize.DATE,
        allowNull: true
      },

      totalHours: {
        type: Sequelize.FLOAT,
        allowNull: true
      },

      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },

      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });

    // 🔒 One attendance per user per day
    await queryInterface.addConstraint('Attendances', {
      fields: ['userId', 'date'],
      type: 'unique',
      name: 'unique_attendance_per_user_per_day'
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Attendances');
  }
};
