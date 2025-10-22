import React, { useState, useRef } from 'react';
import { archivoService } from '../services/archivoService';

const UploadArchivos = ({ comprobanteId, onUploadComplete, onClose }) => {
  const [archivos, setArchivos] = useState([]);
  const [subiendo, setSubiendo] = useState(false);
  const [progreso, setProgreso] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    
    // Validar tipos de archivo
    const archivosValidos = files.filter(file => {
      const tiposPermitidos = [
        'application/pdf',
        'image/jpeg',
        'image/jpg', 
        'image/png',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      
      if (!tiposPermitidos.includes(file.type)) {
        alert(`Tipo de archivo no permitido: ${file.name}`);
        return false;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        alert(`Archivo demasiado grande: ${file.name} (Máximo 10MB)`);
        return false;
      }
      
      return true;
    });
    
    setArchivos(prev => [...prev, ...archivosValidos]);
  };

  const handleRemoveFile = (index) => {
    setArchivos(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (archivos.length === 0) {
      alert('Por favor selecciona al menos un archivo');
      return;
    }

    setSubiendo(true);
    setProgreso(0);

    try {
      // Simular progreso (en un caso real usarías axios con onUploadProgress)
      const progressInterval = setInterval(() => {
        setProgreso(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      await archivoService.uploadArchivos(comprobanteId, archivos);
      
      clearInterval(progressInterval);
      setProgreso(100);
      
      setTimeout(() => {
        setSubiendo(false);
        setArchivos([]);
        if (onUploadComplete) onUploadComplete();
        if (onClose) onClose();
        alert('✅ Archivos subidos correctamente');
      }, 500);

    } catch (error) {
      console.error('Error subiendo archivos:', error);
      alert('❌ Error al subir archivos: ' + error.message);
      setSubiendo(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type) => {
    if (type.includes('pdf')) return '📄';
    if (type.includes('image')) return '🖼️';
    if (type.includes('word')) return '📝';
    return '📎';
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>📤 Subir Archivos</h3>
          <button onClick={onClose} className="btn-close">×</button>
        </div>

        <div className="modal-body">
          {/* Área de Dropzone */}
          <div 
            className="dropzone"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.classList.add('drag-over');
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.currentTarget.classList.remove('drag-over');
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.currentTarget.classList.remove('drag-over');
              handleFileSelect({ target: { files: e.dataTransfer.files } });
            }}
          >
            <div className="dropzone-content">
              <div className="dropzone-icon">📁</div>
              <p>Arrastra archivos aquí o haz clic para seleccionar</p>
              <small>PDF, imágenes, Word (Máx. 10MB por archivo)</small>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />
          </div>

          {/* Lista de archivos seleccionados */}
          {archivos.length > 0 && (
            <div className="archivos-lista">
              <h4>Archivos a subir ({archivos.length})</h4>
              {archivos.map((archivo, index) => (
                <div key={index} className="archivo-item">
                  <span className="archivo-icon">
                    {getFileIcon(archivo.type)}
                  </span>
                  <div className="archivo-info">
                    <div className="archivo-nombre">{archivo.name}</div>
                    <div className="archivo-detalles">
                      {formatFileSize(archivo.size)} • {archivo.type}
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveFile(index)}
                    className="btn-eliminar"
                    disabled={subiendo}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Barra de progreso */}
          {subiendo && (
            <div className="upload-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${progreso}%` }}
                ></div>
              </div>
              <div className="progress-text">
                Subiendo... {progreso}%
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button
            onClick={onClose}
            className="btn btn-secondary"
            disabled={subiendo}
          >
            Cancelar
          </button>
          <button
            onClick={handleUpload}
            className="btn btn-primary"
            disabled={subiendo || archivos.length === 0}
          >
            {subiendo ? 'Subiendo...' : `Subir ${archivos.length} Archivo(s)`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadArchivos;