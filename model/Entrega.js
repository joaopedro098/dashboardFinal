const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Entrega = sequelize.define('Entrega', {
  id_entrega: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  transportadora: {
    type: DataTypes.STRING,
    allowNull: false
  },
  regiao: {
    type: DataTypes.STRING,
    allowNull: false
  },
  prazo_days: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  dias_reais: {
    type: DataTypes.INTEGER,
    allowNull: true // Pode ser nulo até que a entrega seja finalizada
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'Pendente' // 'Pendente' ou 'Concluída'
  }
}, {
  tableName: 'entregas',
  timestamps: false
});

module.exports = Entrega;