const express = require('express');
const router = express.Router();
const guiaController = require('../controllers/guiaController');

router.get('/', guiaController.getGuiasByCliente);
router.get('/comprobante/:idComprobante', guiaController.getGuiaByComprobante);

module.exports = router;