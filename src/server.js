const createApp = require('./app');
const ensureDatabase = require('./config/ensureDatabase');
const { sequelize } = require('./config/database');

const app = createApp();
const PORT = Number(process.env.PORT || 3000);

async function startServer() {
  try {
    await ensureDatabase();
    await sequelize.authenticate();
    await sequelize.sync();

    app.listen(PORT, () => {
      console.log(`Servidor executando em http://localhost:${PORT}`);
      console.log('Banco db_em verificado e modelo sincronizado com sucesso.');
    });
  } catch (error) {
    console.error('Falha ao iniciar a aplicação:', error);
    process.exit(1);
  }
}

startServer();
