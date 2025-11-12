const { DataTypes } = require('sequelize');
const sequelize = require('../database');

/* E2 - Create Post Model with Foreign Key
 * Define a Sequelize model for Posts with the following fields:
 * - id: INTEGER, primary key, auto-increment
 * - title: STRING, not null
 * - content: TEXT, not null
 * - published: BOOLEAN, default false
 * - userId: INTEGER, not null, foreign key referencing users table
 * - createdAt: DATE, auto-generated (use timestamps: true)
 * - updatedAt: DATE, auto-generated (use timestamps: true)
 *
 * Use tableName: 'posts' in the model options
 *
 */

const Post = sequelize.define('Post', {
}, {
  tableName: 'posts',
  timestamps: true,
});

module.exports = Post;
