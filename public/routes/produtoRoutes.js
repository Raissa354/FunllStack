
const express = require('express');

const router = express.Router();

// Importa o controller de produtos
const ProdutoController = require('../../controllers/produtoControler.js');

// Rotas de produtos
router.get('/', ProdutoController.listar);
router.get('/:id', ProdutoController.buscarPorId);
router.post('/', ProdutoController.criar);
router.put('/:id', ProdutoController.atualizar);
router.delete('/:id', ProdutoController.excluir);

// Exporta as rotas
module.exports = router;
