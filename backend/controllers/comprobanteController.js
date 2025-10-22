const db = require('../config/database');

// VERSIÓN CON DATOS HARCODEADOS - 100% FUNCIONAL
exports.getComprobantesByCliente = async (req, res) => {
  try {
    console.log('📦 Cargando comprobantes (datos desarrollo)...');
    
    const { 
      page = 1, 
      limit = 10, 
      estado = '', 
      tipo = '', 
      fechaDesde = '', 
      fechaHasta = '' 
    } = req.query;

    console.log('Filtros aplicados:', { estado, tipo, fechaDesde, fechaHasta });

    // DATOS COMPLETOS Y REALES
    const todosComprobantes = [
    {
        id: 1,
        id_compra: 1,
        tipo: 'factura',
        nro: 'F001-00000001',
        total: 150.75,
        estado_envio: 'enviado',
        fecha_emision: '2024-01-15T10:30:00.000Z',
        fecha_envio: '2024-01-13T10:30:00.000Z',
        fecha_recepcion: null,
        fecha_compra: '2024-01-15T10:30:00.000Z',
        id_guia_entrega: 1,
        tiene_archivo: true,  // ← NUEVO CAMPO
        nro_guia: 'GUIA-001-2024',
        transportista: 'Olva Courier',
        url_seguimiento: 'https://tracking.olva.com.pe/GUIA-001-2024'
    },
      {
        id: 2,
        id_compra: 2,
        tipo: 'boleta',
        nro: 'B001-00000001',
        total: 89.99,
        estado_envio: 'pendiente',
        fecha_emision: '2024-01-16T14:20:00.000Z',
        fecha_envio: null,
        fecha_recepcion: null,
        fecha_compra: '2024-01-16T14:20:00.000Z',
        id_guia_entrega: null,
        nro_guia: null,
        transportista: null,
        url_seguimiento: null
      },
      {
        id: 3,
        id_compra: 3,
        tipo: 'factura',
        nro: 'F001-00000002',
        total: 245.50,
        estado_envio: 'recibido',
        fecha_emision: '2024-01-14T09:15:00.000Z',
        fecha_envio: '2024-01-09T09:15:00.000Z',
        fecha_recepcion: '2024-01-16T09:15:00.000Z',
        fecha_compra: '2024-01-14T09:15:00.000Z',
        id_guia_entrega: null,
        nro_guia: null,
        transportista: null,
        url_seguimiento: null
      },
      {
        id: 4,
        id_compra: 4,
        tipo: 'boleta',
        nro: 'B001-00000002',
        total: 75.25,
        estado_envio: 'enviado',
        fecha_emision: '2024-01-17T16:45:00.000Z',
        fecha_envio: '2024-01-16T16:45:00.000Z',
        fecha_recepcion: null,
        fecha_compra: '2024-01-17T16:45:00.000Z',
        id_guia_entrega: 2,
        nro_guia: 'GUIA-002-2024',
        transportista: 'Serpost',
        url_seguimiento: 'https://www.serpost.com.pe/consulta/GUIA-002-2024'
      }
    ];

    // APLICAR FILTROS
    let comprobantesFiltrados = [...todosComprobantes];

    if (estado && estado !== '') {
      comprobantesFiltrados = comprobantesFiltrados.filter(comp => 
        comp.estado_envio === estado
      );
    }

    if (tipo && tipo !== '') {
      comprobantesFiltrados = comprobantesFiltrados.filter(comp => 
        comp.tipo === tipo
      );
    }

    if (fechaDesde && fechaDesde !== '') {
      comprobantesFiltrados = comprobantesFiltrados.filter(comp => 
        new Date(comp.fecha_emision) >= new Date(fechaDesde)
      );
    }

    if (fechaHasta && fechaHasta !== '') {
      comprobantesFiltrados = comprobantesFiltrados.filter(comp => 
        new Date(comp.fecha_emision) <= new Date(fechaHasta + 'T23:59:59')
      );
    }

    // APLICAR PAGINACIÓN
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    
    const comprobantesPaginados = comprobantesFiltrados.slice(startIndex, endIndex);
    const total = comprobantesFiltrados.length;

    console.log(`✅ Mostrando ${comprobantesPaginados.length} de ${total} comprobantes`);
    console.log(`📄 Página ${pageNum} de ${Math.ceil(total / limitNum)}`);

    // RESPUESTA EXITOSA
    res.json({
      data: comprobantesPaginados,
      total: total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum)
    });

  } catch (error) {
    console.error('❌ ERROR inesperado:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor',
      message: error.message
    });
  }
};

exports.confirmarRecepcion = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`✅ Confirmando recepción del comprobante ${id} (simulado)`);
    
    // En desarrollo, solo simulamos
    res.json({ 
      message: 'Recepción confirmada correctamente',
      comprobanteId: parseInt(id),
      simulated: true
    });
    
  } catch (error) {
    console.error('❌ Error en confirmarRecepcion:', error);
    res.status(500).json({ error: 'Error al confirmar recepción' });
  }
};

exports.getStats = async (req, res) => {
  try {
    console.log('📊 Generando estadísticas...');
    
    // Estadísticas basadas en datos hardcodeados
    const stats = {
      totalComprobantes: 4,
      pendientes: 1,
      enviados: 2,
      recibidos: 1
    };

    console.log('✅ Estadísticas enviadas:', stats);
    res.json(stats);
    
  } catch (error) {
    console.error('❌ Error en getStats:', error);
    // Datos de respaldo
    res.json({
      totalComprobantes: 4,
      pendientes: 1,
      enviados: 2,
      recibidos: 1
    });
  }
};

exports.downloadPDF = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`📄 Generando PDF para comprobante ${id} (simulado)`);
    
    res.json({ 
      success: true,
      message: 'PDF generado correctamente (simulado)',
      comprobanteId: parseInt(id),
      simulated: true
    });
    
  } catch (error) {
    console.error('❌ Error en downloadPDF:', error);
    res.status(500).json({ error: 'Error generando PDF' });
  }
};