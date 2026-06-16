const Sequelize = require('sequelize');
const sequelize = new Sequelize('dashboard2', 'root', '109191329', {
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = sequelize;