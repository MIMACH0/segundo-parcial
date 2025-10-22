exports.getGuiaByComprobante = async (req, res) => {
  try {
    const { idComprobante } = req.params;
    console.log(`🚚 Solicitando guía para comprobante ${idComprobante}`);
    
    // Datos simulados basados en la BD real
    const guias = {
      1: {
        id: 1,
        nro_guia: 'GUIA-001-2024',
        transportista: 'Olva Courier',
        url_seguimiento: 'https://tracking.olva.com.pe/GUIA-001-2024',
        estado: 'en_transito',
        fecha_emision: '2024-01-15T10:30:00.000Z',
        fecha_estimada: '2024-01-18'
      },
      4: {
        id: 2,
        nro_guia: 'GUIA-002-2024', 
        transportista: 'Serpost',
        url_seguimiento: 'https://www.serpost.com.pe/consulta/GUIA-002-2024',
        estado: 'en_transito',
        fecha_emision: '2024-01-16T16:45:00.000Z',
        fecha_estimada: '2024-01-19'
      }
    };
    
    const guia = guias[idComprobante];
    
    if (!guia) {
      return res.status(404).json({ 
        error: 'No hay guía de entrega para este comprobante',
        comprobanteId: parseInt(idComprobante)
      });
    }
    
    console.log(`✅ Guía encontrada: ${guia.nro_guia}`);
    res.json(guia);
    
  } catch (error) {
    console.error('❌ Error en getGuiaByComprobante:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};