const express = require('express');
const router = express.Router();
const comprobanteController = require('../controllers/comprobanteController');

// Rutas públicas sin autenticación
router.get('/', comprobanteController.getComprobantesByCliente);
router.put('/:id/confirmar', comprobanteController.confirmarRecepcion);
router.get('/stats', comprobanteController.getStats);

module.exports = router;