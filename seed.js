const sequelize = require('./config/database');
const Entrega = require('./model/Entrega');

const dadosIniciais = [
  { id_entrega: 301, transportadora: 'RotaMax', regiao: 'Sudeste', prazo_days: 3, dias_reais: 7, status: 'Concluída' },
  { id_entrega: 302, transportadora: 'ViaCargo', regiao: 'Sul', prazo_days: 5, dias_reais: 5, status: 'Concluída' },
  { id_entrega: 303, transportadora: 'FlashLog', regiao: 'Nordeste', prazo_days: 4, dias_reais: 9, status: 'Concluída' },
  { id_entrega: 304, transportadora: 'RotaMax', regiao: 'Norte', prazo_days: 6, dias_reais: 4, status: 'Concluída' },
  { id_entrega: 305, transportadora: 'ViaCargo', regiao: 'Centro-Oeste', prazo_days: 2, dias_reais: 6, status: 'Concluída' },
  { id_entrega: 306, transportadora: 'FlashLog', regiao: 'Sul', prazo_days: 5, dias_reais: 12, status: 'Concluída' },
  { id_entrega: 307, transportadora: 'RotaMax', regiao: 'Sul', prazo_days: 6, dias_reais: 9, status: 'Concluída' },
  { id_entrega: 308, transportadora: 'ViaCargo', regiao: 'Sudeste', prazo_days: 3, dias_reais: 4, status: 'Concluída' },
  { id_entrega: 309, transportadora: 'FlashLog', regiao: 'Norte', prazo_days: 5, dias_reais: 5, status: 'Concluída' },
  { id_entrega: 310, transportadora: 'ViaCargo', regiao: 'Nordeste', prazo_days: 4, dias_reais: 8, status: 'Concluída' }
];

async function popularBanco() {
  await sequelize.sync({ force: true }); // Limpa o banco anterior
  await Entrega.bulkCreate(dadosIniciais);
  console.log("Banco de dados populado com os dados da tabela com sucesso!");
  process.exit();
}

popularBanco();