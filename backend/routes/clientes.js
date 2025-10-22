const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/clienteController');

// Ruta pública sin autenticación
router.put('/direccion', clienteController.actualizarDireccion);

module.exports = router;