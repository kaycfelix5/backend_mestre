require('dotenv').config();
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const ensureDatabase = require('../config/ensureDatabase');
const { sequelize } = require('../config/database');
const LeituraRepository = require('../repositories/LeituraRepository');
const LeituraService = require('../services/LeituraService');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');

async function readCsvFile(csvPath) {
  const rows = [];

  await new Promise((resolve, reject) => {
    fs.createReadStream(csvPath)
      .pipe(csv())
      .on('data', (row) => rows.push(row))
      .on('end', resolve)
      .on('error', reject);
  });

  return rows;
}

async function main() {
  const clearBefore = process.argv.includes('--clear');
  const csvPath = path.resolve(__dirname, '../../data/em.csv');

  await ensureDatabase();
  await sequelize.authenticate();
  await sequelize.sync();

  const repository = new LeituraRepository();
  const service = new LeituraService(repository);

  try {
    if (!fs.existsSync(csvPath)) {
      throw new Error(`Arquivo CSV não encontrado em: ${csvPath}`);
    }

    const linhas = await readCsvFile(csvPath);
    const registros = linhas.map((linha) => LeituraRequestDTO.from(linha));
    const resultado = await service.importarEmLote(registros, clearBefore);

    console.log(`Importação concluída com sucesso. Total importado: ${resultado.imported}`);
  } catch (error) {
    console.error('Falha na importação do CSV:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

main();
