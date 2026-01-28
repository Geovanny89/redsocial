const sequelize = require('../db/database');

const User =require('./User/User');
const Publication =require('./Publication/Publication');

// Relaciones
User.hasMany(Publication, { foreignKey: 'userId' });
Publication.belongsTo(User, { foreignKey: 'userId' });

module.exports = sequelize.models;
