import React, { useState, useEffect, useCallback } from 'react';
import { comprobanteService } from '../services/comprobanteService';
//import { archivoService } from '../services/archivoService';
import UploadArchivos from '../components/UploadArchivos';
import GestionArchivosModal from '../components/GestionArchivosModal';

const Comprobantes = () => {
  const [comprobantes, setComprobantes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    estado: '',
    tipo: '',
    fechaDesde: '',
    fechaHasta: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0
  });
  
  // Nuevos estados para archivos
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showGestionModal, setShowGestionModal] = useState(false);
  const [comprobanteSeleccionado, setComprobanteSeleccionado] = useState(null);

  // Cargar comprobantes
  const loadComprobantes = useCallback(async () => {
    try {
      setLoading(true);
      const response = await comprobanteService.getComprobantes({
        ...filters,
        page: pagination.page,
        limit: pagination.limit
      });
      setComprobantes(response.data);
      setPagination(prev => ({ ...prev, total: response.total }));
    } catch (error) {
      console.error('Error cargando comprobantes:', error);
      alert('Error al cargar los comprobantes: ' + (error.message || 'Error de conexión'));
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.page, pagination.limit]);

  useEffect(() => {
    loadComprobantes();
  }, [loadComprobantes]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const confirmarRecepcion = async (idComprobante) => {
    if (window.confirm('¿Confirmar recepción de este comprobante?')) {
      try {
        await comprobanteService.confirmarRecepcion(idComprobante);
        alert('✅ Recepción confirmada correctamente');
        loadComprobantes();
      } catch (error) {
        console.error('Error confirmando recepción:', error);
        alert('❌ Error al confirmar recepción: ' + (error.response?.data?.error || error.message));
      }
    }
  };

  const descargarPDF = async (idComprobante) => {
    try {
      await comprobanteService.downloadPDF(idComprobante);
    } catch (error) {
      console.error('Error descargando PDF:', error);
      alert('Error al descargar el PDF');
    }
  };

  const verGuiaEntrega = async (idComprobante) => {
    try {
      const guia = await comprobanteService.getGuiaEntrega(idComprobante);
      if (guia && guia.url_seguimiento) {
        window.open(guia.url_seguimiento, '_blank');
      } else {
        alert('No hay guía de entrega disponible para este comprobante');
      }
    } catch (error) {
      alert('No se encontró guía de entrega para este comprobante');
    }
  };

  // Nueva función para manejar upload completado
  const handleUploadComplete = () => {
    loadComprobantes(); // Recargar la lista para actualizar el estado de archivos
  };

  // Nueva función para abrir gestión de archivos
  const abrirGestionArchivos = (comprobante) => {
    setComprobanteSeleccionado(comprobante);
    setShowGestionModal(true);
  };

  // Nueva función para abrir upload de archivos
  const abrirUploadArchivos = (comprobante) => {
    setComprobanteSeleccionado(comprobante);
    setShowUploadModal(true);
  };

  const getEstadoBadge = (estado) => {
    const clases = {
      pendiente: 'badge badge-pendiente',
      enviado: 'badge badge-enviado',
      recibido: 'badge badge-recibido'
    };
    return clases[estado] || 'badge';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN'
    }).format(amount);
  };

  return (
    <div>
      <div className="card">
        <h1>Mis Comprobantes</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          Gestiona y realiza seguimiento de tus comprobantes
        </p>
      </div>

      {/* Filtros */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Filtros</h3>
        <div className="grid grid-cols-4">
          <div className="form-group">
            <label className="form-label">Estado</label>
            <select
              value={filters.estado}
              onChange={(e) => handleFilterChange('estado', e.target.value)}
              className="form-input"
            >
              <option value="">Todos</option>
              <option value="pendiente">Pendiente</option>
              <option value="enviado">Enviado</option>
              <option value="recibido">Recibido</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Tipo</label>
            <select
              value={filters.tipo}
              onChange={(e) => handleFilterChange('tipo', e.target.value)}
              className="form-input"
            >
              <option value="">Todos</option>
              <option value="factura">Factura</option>
              <option value="boleta">Boleta</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Fecha Desde</label>
            <input
              type="date"
              value={filters.fechaDesde}
              onChange={(e) => handleFilterChange('fechaDesde', e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Fecha Hasta</label>
            <input
              type="date"
              value={filters.fechaHasta}
              onChange={(e) => handleFilterChange('fechaHasta', e.target.value)}
              className="form-input"
            />
          </div>
        </div>
      </div>

      {/* Tabla de Comprobantes */}
      <div className="card">
        <div className="table-container">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <>
              <table className="table">
                <thead>
                  <tr>
                    <th>Comprobante</th>
                    <th>Fecha Emisión</th>
                    <th>Total</th>
                    <th>Estado</th>
                    <th>Archivos</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {comprobantes.map((comp) => (
                    <tr key={comp.id}>
                      <td>
                        <div>
                          <strong>{comp.tipo.toUpperCase()} #{comp.nro}</strong>
                          <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                            Compra #{comp.id_compra}
                            {comp.nro_guia && (
                              <div>📦 Guía: {comp.nro_guia}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>{formatDate(comp.fecha_emision)}</td>
                      <td>{formatCurrency(comp.total)}</td>
                      <td>
                        <span className={getEstadoBadge(comp.estado_envio)}>
                          {comp.estado_envio}
                        </span>
                      </td>
                      <td>
                        {comp.tiene_archivo ? (
                          <span className="badge badge-success">📁 Con archivos</span>
                        ) : (
                          <span className="badge badge-secondary">📭 Sin archivos</span>
                        )}
                      </td>
                      <td>
                        <div className="acciones-grid">
                          {/* Botones existentes */}
                          <button
                            onClick={() => confirmarRecepcion(comp.id)}
                            disabled={comp.estado_envio !== 'enviado'}
                            className={`btn ${comp.estado_envio === 'enviado' ? 'btn-success' : ''}`}
                            style={{ 
                              opacity: comp.estado_envio === 'enviado' ? 1 : 0.5,
                              cursor: comp.estado_envio === 'enviado' ? 'pointer' : 'not-allowed'
                            }}
                          >
                            ✅ Confirmar
                          </button>
                          
                          <button 
                            onClick={() => descargarPDF(comp.id)}
                            className="btn btn-primary"
                          >
                            📄 PDF
                          </button>
                          
                          {comp.nro_guia && (
                            <button 
                              onClick={() => verGuiaEntrega(comp.id)}
                              className="btn btn-warning"
                            >
                              🚚 Guía
                            </button>
                          )}
                          
                          {/* Nuevos botones de archivos */}
                          <button
                            onClick={() => abrirUploadArchivos(comp)}
                            className="btn btn-info"
                            title="Subir archivos"
                          >
                            📤 Subir
                          </button>
                          
                          <button
                            onClick={() => abrirGestionArchivos(comp)}
                            className="btn btn-secondary"
                            disabled={!comp.tiene_archivo}
                            style={{
                              opacity: comp.tiene_archivo ? 1 : 0.5,
                              cursor: comp.tiene_archivo ? 'pointer' : 'not-allowed'
                            }}
                            title="Gestionar archivos"
                          >
                            📁 Gestionar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {comprobantes.length === 0 && (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '3rem',
                  color: 'var(--text-secondary)'
                }}>
                  No se encontraron comprobantes
                </div>
              )}
            </>
          )}
        </div>

        {/* Paginación */}
        {comprobantes.length > 0 && (
          <div className="pagination">
            <div className="pagination-info">
              <span>
                Mostrando {((pagination.page - 1) * pagination.limit) + 1} -{' '}
                {Math.min(pagination.page * pagination.limit, pagination.total)} de{' '}
                {pagination.total} comprobantes
              </span>
            </div>
            <div className="pagination-buttons">
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                disabled={pagination.page === 1}
                className="btn"
                style={{ 
                  background: pagination.page === 1 ? '#f1f5f9' : 'var(--primary-color)',
                  color: pagination.page === 1 ? '#64748b' : 'white'
                }}
              >
                Anterior
              </button>
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                disabled={pagination.page * pagination.limit >= pagination.total}
                className="btn"
                style={{ 
                  background: pagination.page * pagination.limit >= pagination.total ? '#f1f5f9' : 'var(--primary-color)',
                  color: pagination.page * pagination.limit >= pagination.total ? '#64748b' : 'white'
                }}
              >
                Siguiente
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modales */}
      {showUploadModal && comprobanteSeleccionado && (
        <UploadArchivos
          comprobanteId={comprobanteSeleccionado.id}
          onUploadComplete={handleUploadComplete}
          onClose={() => setShowUploadModal(false)}
        />
      )}

      {showGestionModal && comprobanteSeleccionado && (
        <GestionArchivosModal
          comprobante={comprobanteSeleccionado}
          onClose={() => setShowGestionModal(false)}
          onArchivosChange={handleUploadComplete}
        />
      )}
    </div>
  );
};

export default Comprobantes;