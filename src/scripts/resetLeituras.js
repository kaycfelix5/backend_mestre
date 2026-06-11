require('dotenv').config();
const ensureDatabase = require('../config/ensureDatabase');
const { sequelize } = require('../config/database');
const LeituraRepository = require('../repositories/LeituraRepository');
const LeituraService = require('../services/LeituraService');

async function main() {
  await ensureDatabase();
  await sequelize.authenticate();
  await sequelize.sync();

  const repository = new LeituraRepository();
  const service = new LeituraService(repository);

  try {
    const resultado = await service.excluirTodas();
    console.log(`Tabela leituras limpa com sucesso. Registros removidos: ${resultado.deleted}`);
  } catch (error) {
    console.error('Falha ao limpar a tabela leituras:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

main();
