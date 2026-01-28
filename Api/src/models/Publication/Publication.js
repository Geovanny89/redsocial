const { DataTypes } = require('sequelize');
const sequelize = require('../../db/database');

const Publication = sequelize.define('Publication', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }

}, {
  tableName: 'publications',
  timestamps: true
});

module.exports = Publication;
