const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/clienteController');
const { authenticate } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/authorize');

// Todas as rotas exigem autenticação
router.use(authenticate);

router.get('/', clienteController.getAllClientes);
router.get('/:id', clienteController.getClienteById);
router.post('/', requireAdmin, clienteController.createCliente);
router.put('/:id', requireAdmin, clienteController.updateCliente);
router.delete('/:id', requireAdmin, clienteController.deleteCliente);

module.exports = router;
