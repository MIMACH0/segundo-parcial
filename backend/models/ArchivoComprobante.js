const db = require('../config/database');

class ArchivoComprobante {
    static async create(archivoData) {
        const [result] = await db.execute(
            `INSERT INTO archivos_comprobantes 
             (id_comprobante, nombre_archivo, ruta_archivo, tipo_archivo, tamaño) 
             VALUES (?, ?, ?, ?, ?)`,
            [
                archivoData.id_comprobante,
                archivoData.nombre_archivo,
                archivoData.ruta_archivo,
                archivoData.tipo_archivo,
                archivoData.tamaño
            ]
        );

        // Actualizar el comprobante para indicar que tiene archivo
        await db.execute(
            'UPDATE comprobantes SET tiene_archivo = TRUE WHERE id = ?',
            [archivoData.id_comprobante]
        );

        return result.insertId;
    }

    static async findByComprobante(idComprobante) {
        const [rows] = await db.execute(
            'SELECT * FROM archivos_comprobantes WHERE id_comprobante = ? ORDER BY fecha_subida DESC',
            [idComprobante]
        );
        return rows;
    }

    static async findById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM archivos_comprobantes WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    static async delete(id) {
        const [result] = await db.execute(
            'DELETE FROM archivos_comprobantes WHERE id = ?',
            [id]
        );

        if (result.affectedRows > 0) {
            // Verificar si el comprobante aún tiene archivos
            const archivos = await this.findByComprobante(
                (await this.findById(id))?.id_comprobante
            );
            
            if (archivos.length === 0) {
                await db.execute(
                    'UPDATE comprobantes SET tiene_archivo = FALSE WHERE id = ?',
                    [(await this.findById(id))?.id_comprobante]
                );
            }
        }

        return result.affectedRows > 0;
    }
}

module.exports = ArchivoComprobante;