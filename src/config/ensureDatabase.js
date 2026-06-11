require('dotenv').config();
const { Client } = require('pg');

async function ensureDatabase() {
  const maintenanceDatabase = process.env.DB_MAINTENANCE_NAME || 'postgres';
  const databaseName = process.env.DB_NAME;

  if (!databaseName) {
    throw new Error('DB_NAME não foi definido no arquivo .env.');
  }

  const client = new Client({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 5432),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: maintenanceDatabase
  });

  await client.connect();

  try {
    const result = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [databaseName]);

    if (result.rowCount === 0) {
      const safeDatabaseName = String(databaseName).replace(/"/g, '""');
      await client.query(`CREATE DATABASE "${safeDatabaseName}"`);
      console.log(`Banco de dados "${databaseName}" criado com sucesso.`);
    }
  } finally {
    await client.end();
  }
}

module.exports = ensureDatabase;
