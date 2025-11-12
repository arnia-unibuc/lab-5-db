const { DataTypes } = require('sequelize');
const sequelize = require('../database');

/* E1 - Create User Model
 * Define a Sequelize model for Users with the following fields:
 * - id: INTEGER, primary key, auto-increment
 * - name: STRING, not null
 * - email: STRING, not null, unique
 * - age: INTEGER, optional
 * - createdAt: DATE, auto-generated (use timestamps: true)
 * - updatedAt: DATE, auto-generated (use timestamps: true)
 *
 * Use tableName: 'users' in the model options
 *
 */

const User = sequelize.define('User', {
}, {
  tableName: 'users',
  timestamps: true,
});

module.exports = User;
