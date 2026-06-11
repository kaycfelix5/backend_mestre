const leituraRoutes = require('./leituraRoutes');

function registerRoutes(app) {
  app.get('/', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'API RESTful backend-base-em em execução.',
      data: {
        descricao: 'API em n-camadas para leituras ambientais armazenadas em PostgreSQL.',
        banco: 'db_em',
        rotasPrincipais: [
          'GET /api',
          'GET /api/health',
          'GET /api/leituras',
          'GET /api/leituras/:id',
          'POST /api/leituras',
          'PUT /api/leituras/:id',
          'DELETE /api/leituras/:id',
          'DELETE /api/leituras'
        ]
      }
    });
  });

  app.get('/api', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Resumo das rotas da API.',
      data: {
        health: 'GET /api/health',
        leituras: {
          listar: 'GET /api/leituras',
          buscarPorId: 'GET /api/leituras/:id',
          criar: 'POST /api/leituras',
          atualizar: 'PUT /api/leituras/:id',
          excluirUma: 'DELETE /api/leituras/:id',
          excluirTodas: 'DELETE /api/leituras'
        }
      }
    });
  });

  app.get('/api/health', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'API em execução.',
      data: {
        status: 'ok'
      }
    });
  });

  app.use('/api/leituras', leituraRoutes);
}

module.exports = registerRoutes;
