const db = require('../config/database');

exports.actualizarDireccion = async (req, res) => {
  try {
    const { direccion, telefono, departamento, provincia, distrito, referencia } = req.body;
    
    console.log('🏠 Actualizando dirección...', { direccion, telefono });

    // Validaciones simples
    if (!direccion || !telefono) {
      return res.status(400).json({ 
        error: 'Dirección y teléfono son requeridos' 
      });
    }

    await db.execute(
      `UPDATE clientes 
       SET direccion = ?, telefono = ?, departamento = ?, provincia = ?, distrito = ?, referencia = ?
       WHERE id = 1`,
      [direccion, telefono, departamento, provincia, distrito, referencia]
    );

    // Obtener usuario actualizado
    const [users] = await db.execute(
      'SELECT id, nombre, correo, direccion, telefono, departamento, provincia, distrito, referencia FROM clientes WHERE id = 1'
    );
    
    console.log('✅ Dirección actualizada correctamente');
    
    res.json({ 
      message: 'Dirección actualizada correctamente',
      user: users[0]
    });
    
  } catch (error) {
    console.error('❌ Error actualizando dirección:', error);
    res.status(500).json({ error: 'Error al actualizar la dirección' });
  }
};