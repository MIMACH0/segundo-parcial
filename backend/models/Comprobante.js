const db = require('../config/database');

class Comprobante {
  static async findByCliente(idCliente, filters = {}) {
    let query = `
      SELECT c.*, comp.fecha as fecha_compra
      FROM comprobantes c
      INNER JOIN compras comp ON c.id_compra = comp.id
      WHERE comp.id_cliente = ?
    `;
    
    const params = [idCliente];
    
    // Aplicar filtros
    if (filters.estado) {
      query += ' AND c.estado_envio = ?';
      params.push(filters.estado);
    }
    
    if (filters.tipo) {
      query += ' AND c.tipo = ?';
      params.push(filters.tipo);
    }
    
    if (filters.fechaDesde) {
      query += ' AND c.fecha_emision >= ?';
      params.push(filters.fechaDesde);
    }
    
    if (filters.fechaHasta) {
      query += ' AND c.fecha_emision <= ?';
      params.push(filters.fechaHasta);
    }
    
    // Ordenar y paginar
    query += ' ORDER BY c.fecha_emision DESC';
    
    if (filters.limit) {
      query += ' LIMIT ? OFFSET ?';
      params.push(parseInt(filters.limit));
      params.push((parseInt(filters.page) - 1) * parseInt(filters.limit));
    }
    
    const [rows] = await db.execute(query, params);
    return rows;
  }

  static async countByCliente(idCliente, filters = {}) {
    let query = `
      SELECT COUNT(*) as total
      FROM comprobantes c
      INNER JOIN compras comp ON c.id_compra = comp.id
      WHERE comp.id_cliente = ?
    `;
    
    const params = [idCliente];
    
    if (filters.estado) {
      query += ' AND c.estado_envio = ?';
      params.push(filters.estado);
    }
    
    if (filters.tipo) {
      query += ' AND c.tipo = ?';
      params.push(filters.tipo);
    }
    
    const [rows] = await db.execute(query, params);
    return rows[0].total;
  }

  static async updateEstado(id, estado) {
    const fechaField = estado === 'recibido' ? 'fecha_recepcion' : 
                      estado === 'enviado' ? 'fecha_envio' : 'fecha_emision';
    
    const [result] = await db.execute(
      `UPDATE comprobantes SET estado_envio = ?, ${fechaField} = NOW() WHERE id = ?`,
      [estado, id]
    );
    
    return result.affectedRows > 0;
  }

  static async getStats(idCliente) {
    const [rows] = await db.execute(
      `SELECT 
        COUNT(*) as totalComprobantes,
        SUM(CASE WHEN estado_envio = 'pendiente' THEN 1 ELSE 0 END) as pendientes,
        SUM(CASE WHEN estado_envio = 'enviado' THEN 1 ELSE 0 END) as enviados,
        SUM(CASE WHEN estado_envio = 'recibido' THEN 1 ELSE 0 END) as recibidos
       FROM comprobantes c
       INNER JOIN compras comp ON c.id_compra = comp.id
       WHERE comp.id_cliente = ?`,
      [idCliente]
    );
    return rows[0];
  }
}

module.exports = Comprobante;