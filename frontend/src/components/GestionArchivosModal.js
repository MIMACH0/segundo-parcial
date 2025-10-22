import React, { useState, useEffect, useCallback } from 'react';
import { archivoService } from '../services/archivoService';

const GestionArchivosModal = ({ comprobante, onClose, onArchivosChange }) => {
  const [archivos, setArchivos] = useState([]);
  const [cargando, setCargando] = useState(true);

  const cargarArchivos = useCallback(async () => {
    try {
      setCargando(true);
      const archivosData = await archivoService.getArchivosComprobante(comprobante.id);
      setArchivos(archivosData);
    } catch (error) {
      console.error('Error cargando archivos:', error);
      alert('Error al cargar archivos');
    } finally {
      setCargando(false);
    }
  }, [comprobante.id]);

  useEffect(() => {
    cargarArchivos();
  }, [cargarArchivos]);

  const handleDescargar = async (idArchivo) => {
    try {
      await archivoService.downloadArchivo(idArchivo);
    } catch (error) {
      console.error('Error descargando archivo:', error);
      alert('Error al descargar archivo');
    }
  };

  const handlePreview = async (idArchivo) => {
    try {
      await archivoService.previewArchivo(idArchivo);
    } catch (error) {
      console.error('Error en preview:', error);
      alert('Error al visualizar archivo');
    }
  };

  const handleEliminar = async (idArchivo) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este archivo?')) {
      return;
    }

    try {
      await archivoService.deleteArchivo(idArchivo);
      setArchivos(prev => prev.filter(archivo => archivo.id !== idArchivo));
      
      if (onArchivosChange) {
        onArchivosChange();
      }
      
      alert('✅ Archivo eliminado correctamente');
    } catch (error) {
      console.error('Error eliminando archivo:', error);
      alert('Error al eliminar archivo');
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatFecha = (fechaString) => {
    return new Date(fechaString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFileIcon = (tipo) => {
    if (tipo.includes('pdf')) return '📄';
    if (tipo.includes('image')) return '🖼️';
    if (tipo.includes('word')) return '📝';
    return '📎';
  };

  const puedePreview = (tipo) => {
    return tipo.includes('pdf') || tipo.includes('image');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content large">
        <div className="modal-header">
          <h3>📁 Archivos del Comprobante</h3>
          <button onClick={onClose} className="btn-close">×</button>
        </div>

        <div className="modal-body">
          {/* Información del comprobante */}
          <div className="comprobante-info">
            <strong>{comprobante.tipo.toUpperCase()} #{comprobante.nro}</strong>
            <br />
            <span className="text-muted">Total: S/ {comprobante.total}</span>
          </div>

          {/* Lista de archivos */}
          <div className="archivos-container">
            <h4>Archivos Adjuntos ({archivos.length})</h4>
            
            {cargando ? (
              <div className="loading">Cargando archivos...</div>
            ) : archivos.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <p>No hay archivos adjuntos</p>
                <small>Sube archivos usando el botón "Subir Archivos"</small>
              </div>
            ) : (
              <div className="archivos-grid">
                {archivos.map(archivo => (
                  <div key={archivo.id} className="archivo-card">
                    <div className="archivo-header">
                      <span className="archivo-icon">
                        {getFileIcon(archivo.tipo)}
                      </span>
                      <div className="archivo-actions">
                        {puedePreview(archivo.tipo) && (
                          <button
                            onClick={() => handlePreview(archivo.id)}
                            className="btn-action"
                            title="Vista previa"
                          >
                            👁️
                          </button>
                        )}
                        <button
                          onClick={() => handleDescargar(archivo.id)}
                          className="btn-action"
                          title="Descargar"
                        >
                          ⬇️
                        </button>
                        <button
                          onClick={() => handleEliminar(archivo.id)}
                          className="btn-action danger"
                          title="Eliminar"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                    
                    <div className="archivo-body">
                      <div className="archivo-nombre" title={archivo.nombre}>
                        {archivo.nombre}
                      </div>
                      <div className="archivo-detalles">
                        <div className="archivo-size">
                          {formatFileSize(archivo.tamaño)}
                        </div>
                        <div className="archivo-fecha">
                          {formatFecha(archivo.fecha_subida)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-primary">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default GestionArchivosModal;