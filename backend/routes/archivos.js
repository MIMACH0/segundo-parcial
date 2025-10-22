const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const archivoController = require('../controllers/archivoController');

// Subir archivos (múltiples)
router.post('/comprobante/:id/upload', 
    upload.array('archivos', 5), 
    archivoController.uploadArchivos
);

// Obtener archivos de un comprobante
router.get('/comprobante/:id', archivoController.getArchivosByComprobante);

// Descargar archivo
router.get('/download/:id', archivoController.downloadArchivo);

// Preview de archivo
router.get('/preview/:id', archivoController.previewArchivo);

// Eliminar archivo
router.delete('/:id', archivoController.deleteArchivo);

module.exports = router;