const ArchivoComprobante = require('../models/ArchivoComprobante');
const path = require('path');
const fs = require('fs');

exports.uploadArchivos = async (req, res) => {
    try {
        const { id } = req.params;
        
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'No se subieron archivos' });
        }

        const archivosSubidos = [];

        for (const file of req.files) {
            const archivoData = {
                id_comprobante: parseInt(id),
                nombre_archivo: file.originalname,
                ruta_archivo: file.path,
                tipo_archivo: file.mimetype,
                tamaño: file.size
            };

            const archivoId = await ArchivoComprobante.create(archivoData);
            
            archivosSubidos.push({
                id: archivoId,
                nombre: file.originalname,
                tipo: file.mimetype,
                tamaño: file.size,
                url: `/api/archivos/download/${archivoId}`
            });
        }

        console.log(`✅ ${archivosSubidos.length} archivos subidos para comprobante ${id}`);
        
        res.json({
            message: 'Archivos subidos correctamente',
            archivos: archivosSubidos,
            total: archivosSubidos.length
        });

    } catch (error) {
        console.error('❌ Error subiendo archivos:', error);
        
        // Eliminar archivos subidos en caso de error
        if (req.files) {
            req.files.forEach(file => {
                if (fs.existsSync(file.path)) {
                    fs.unlinkSync(file.path);
                }
            });
        }

        res.status(500).json({ 
            error: 'Error al subir archivos',
            message: error.message 
        });
    }
};

exports.getArchivosByComprobante = async (req, res) => {
    try {
        const { id } = req.params;
        const archivos = await ArchivoComprobante.findByComprobante(id);
        
        const archivosConInfo = archivos.map(archivo => ({
            id: archivo.id,
            nombre: archivo.nombre_archivo,
            tipo: archivo.tipo_archivo,
            tamaño: archivo.tamaño,
            fecha_subida: archivo.fecha_subida,
            url: `/api/archivos/download/${archivo.id}`,
            previewUrl: `/api/archivos/preview/${archivo.id}`
        }));

        res.json(archivosConInfo);

    } catch (error) {
        console.error('❌ Error obteniendo archivos:', error);
        res.status(500).json({ error: 'Error al obtener archivos' });
    }
};

exports.downloadArchivo = async (req, res) => {
    try {
        const { id } = req.params;
        const archivo = await ArchivoComprobante.findById(id);

        if (!archivo) {
            return res.status(404).json({ error: 'Archivo no encontrado' });
        }

        if (!fs.existsSync(archivo.ruta_archivo)) {
            return res.status(404).json({ error: 'El archivo no existe en el servidor' });
        }

        // Configurar headers para descarga
        res.setHeader('Content-Disposition', `attachment; filename="${archivo.nombre_archivo}"`);
        res.setHeader('Content-Type', archivo.tipo_archivo);

        // Enviar archivo
        res.sendFile(path.resolve(archivo.ruta_archivo));

    } catch (error) {
        console.error('❌ Error descargando archivo:', error);
        res.status(500).json({ error: 'Error al descargar archivo' });
    }
};

exports.previewArchivo = async (req, res) => {
    try {
        const { id } = req.params;
        const archivo = await ArchivoComprobante.findById(id);

        if (!archivo) {
            return res.status(404).json({ error: 'Archivo no encontrado' });
        }

        if (!fs.existsSync(archivo.ruta_archivo)) {
            return res.status(404).json({ error: 'El archivo no existe en el servidor' });
        }

        // Para PDFs y imágenes, permitir visualización en el navegador
        if (archivo.tipo_archivo.includes('pdf') || 
            archivo.tipo_archivo.includes('image')) {
            
            res.setHeader('Content-Type', archivo.tipo_archivo);
            res.setHeader('Content-Disposition', `inline; filename="${archivo.nombre_archivo}"`);
            res.sendFile(path.resolve(archivo.ruta_archivo));
        } else {
            // Para otros tipos, forzar descarga
            res.setHeader('Content-Disposition', `attachment; filename="${archivo.nombre_archivo}"`);
            res.setHeader('Content-Type', archivo.tipo_archivo);
            res.sendFile(path.resolve(archivo.ruta_archivo));
        }

    } catch (error) {
        console.error('❌ Error en preview de archivo:', error);
        res.status(500).json({ error: 'Error al visualizar archivo' });
    }
};

exports.deleteArchivo = async (req, res) => {
    try {
        const { id } = req.params;
        const archivo = await ArchivoComprobante.findById(id);

        if (!archivo) {
            return res.status(404).json({ error: 'Archivo no encontrado' });
        }

        // Eliminar archivo físico
        if (fs.existsSync(archivo.ruta_archivo)) {
            fs.unlinkSync(archivo.ruta_archivo);
        }

        // Eliminar registro de la base de datos
        const deleted = await ArchivoComprobante.delete(id);

        if (deleted) {
            res.json({ message: 'Archivo eliminado correctamente' });
        } else {
            res.status(500).json({ error: 'Error al eliminar archivo' });
        }

    } catch (error) {
        console.error('❌ Error eliminando archivo:', error);
        res.status(500).json({ error: 'Error al eliminar archivo' });
    }
};