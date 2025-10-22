const db = require('../config/database');
const bcrypt = require('bcryptjs');

class Cliente {
  static async findByEmail(email) {
    const [rows] = await db.execute(
      'SELECT * FROM clientes WHERE correo = ?',
      [email]
    );
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT id, nombre, correo, direccion, telefono, departamento, provincia, distrito, referencia FROM clientes WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async updateDireccion(id, direccionData) {
    const { direccion, telefono, departamento, provincia, distrito, referencia } = direccionData;
    
    const [result] = await db.execute(
      `UPDATE clientes 
       SET direccion = ?, telefono = ?, departamento = ?, provincia = ?, distrito = ?, referencia = ?, updated_at = NOW()
       WHERE id = ?`,
      [direccion, telefono, departamento, provincia, distrito, referencia, id]
    );
    
    return result.affectedRows > 0;
  }
}

module.exports = Cliente;