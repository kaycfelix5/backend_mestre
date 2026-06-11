const LeituraRepository = require('../repositories/LeituraRepository');
const LeituraService = require('../services/LeituraService');

const service = new LeituraService(new LeituraRepository());

class LeituraController {
  async listar(req, res, next) {
    try {
      const resultado = await service.listar(req.query);
      return res.status(200).json({
        success: true,
        message: 'Leituras listadas com sucesso.',
        data: resultado.data,
        meta: resultado.meta
      });
    } catch (error) {
      return next(error);
    }
  }

  async buscarPorId(req, res, next) {
    try {
      const leitura = await service.buscarPorId(req.params.id);
      return res.status(200).json({
        success: true,
        message: 'Leitura localizada com sucesso.',
        data: leitura
      });
    } catch (error) {
      return next(error);
    }
  }

  async criar(req, res, next) {
    try {
      const leitura = await service.criar(req.body);
      return res.status(201).json({
        success: true,
        message: 'Leitura criada com sucesso.',
        data: leitura
      });
    } catch (error) {
      return next(error);
    }
  }

  async atualizar(req, res, next) {
    try {
      const leitura = await service.atualizar(req.params.id, req.body);
      return res.status(200).json({
        success: true,
        message: 'Leitura atualizada com sucesso.',
        data: leitura
      });
    } catch (error) {
      return next(error);
    }
  }

  async excluir(req, res, next) {
    try {
      await service.excluir(req.params.id);
      return res.status(200).json({
        success: true,
        message: 'Leitura excluída com sucesso.'
      });
    } catch (error) {
      return next(error);
    }
  }

  async excluirTodas(req, res, next) {
    try {
      const resultado = await service.excluirTodas();
      return res.status(200).json({
        success: true,
        message: 'Todas as leituras foram excluídas com sucesso.',
        data: resultado
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new LeituraController();
