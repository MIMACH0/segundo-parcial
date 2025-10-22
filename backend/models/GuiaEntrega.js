const db = require('../config/database');

class GuiaEntrega {
  static async findByComprobante(idComprobante) {
    const [rows] = await db.execute(
      `SELECT g.*, c.nro as comprobante_nro 
       FROM guias_entrega g 
       INNER JOIN comprobantes c ON g.id_comprobante = c.id 
       WHERE g.id_comprobante = ?`,
      [idComprobante]
    );
    return rows[0];
  }

  static async create(guiaData) {
    const [result] = await db.execute(
      `INSERT INTO guias_entrega 
       (id_comprobante, nro_guia, transportista, fecha_estimada, estado, url_seguimiento, observaciones) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        guiaData.id_comprobante,
        guiaData.nro_guia,
        guiaData.transportista,
        guiaData.fecha_estimada,
        guiaData.estado || 'en_transito',
        guiaData.url_seguimiento,
        guiaData.observaciones
      ]
    );
    
    // Actualizar el comprobante con la guía
    await db.execute(
      'UPDATE comprobantes SET id_guia_entrega = ? WHERE id = ?',
      [result.insertId, guiaData.id_comprobante]
    );
    
    return result.insertId;
  }

  static async getByCliente(idCliente) {
    const [rows] = await db.execute(
      `SELECT g.*, c.nro as comprobante_nro, c.tipo, c.total
       FROM guias_entrega g
       INNER JOIN comprobantes c ON g.id_comprobante = c.id
       INNER JOIN compras co ON c.id_compra = co.id
       WHERE co.id_cliente = ?
       ORDER BY g.fecha_emision DESC`,
      [idCliente]
    );
    return rows;
  }
}

module.exports = GuiaEntrega;