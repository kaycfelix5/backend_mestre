const express = require('express');
const controller = require('../controllers/LeituraController');

const router = express.Router();

router.get('/', controller.listar);
router.get('/:id', controller.buscarPorId);
router.post('/', controller.criar);
router.put('/:id', controller.atualizar);
router.delete('/:id', controller.excluir);
router.delete('/', controller.excluirTodas);

module.exports = router;
