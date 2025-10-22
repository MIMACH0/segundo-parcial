import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { clienteService } from '../services/clienteService';

const DireccionForm = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    direccion: '',
    telefono: '',
    departamento: '',
    provincia: '',
    distrito: '',
    referencia: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        direccion: user.direccion || '',
        telefono: user.telefono || '',
        departamento: user.departamento || '',
        provincia: user.provincia || '',
        distrito: user.distrito || '',
        referencia: user.referencia || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await clienteService.actualizarDireccion(formData);
      updateUser(result.user);
      setMessage('✅ Dirección actualizada correctamente');
    } catch (error) {
      setMessage('❌ Error al actualizar la dirección');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="card">
        <h1>Dirección de Envío</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          Actualiza tu información de contacto y dirección para el envío de comprobantes
        </p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2">
            <div className="form-group">
              <label className="form-label">Dirección Principal *</label>
              <input
                type="text"
                name="direccion"
                className="form-input"
                value={formData.direccion}
                onChange={handleChange}
                required
                placeholder="Av. Ejemplo 123"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Teléfono *</label>
              <input
                type="tel"
                name="telefono"
                className="form-input"
                value={formData.telefono}
                onChange={handleChange}
                required
                placeholder="+51 987 654 321"
              />
            </div>
          </div>

          <div className="grid grid-cols-3">
            <div className="form-group">
              <label className="form-label">Departamento *</label>
              <input
                type="text"
                name="departamento"
                className="form-input"
                value={formData.departamento}
                onChange={handleChange}
                required
                placeholder="Lima"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Provincia *</label>
              <input
                type="text"
                name="provincia"
                className="form-input"
                value={formData.provincia}
                onChange={handleChange}
                required
                placeholder="Lima"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Distrito *</label>
              <input
                type="text"
                name="distrito"
                className="form-input"
                value={formData.distrito}
                onChange={handleChange}
                required
                placeholder="Miraflores"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Referencia</label>
            <textarea
              name="referencia"
              className="form-input"
              value={formData.referencia}
              onChange={handleChange}
              rows="3"
              placeholder="Casa color azul, frente al parque..."
            />
          </div>

          {message && (
            <div style={{ 
              padding: '1rem',
              marginBottom: '1rem',
              borderRadius: '0.375rem',
              background: message.includes('✅') ? '#d1fae5' : '#fee2e2',
              color: message.includes('✅') ? '#065f46' : '#dc2626'
            }}>
              {message}
            </div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Guardando...' : '💾 Guardar Dirección'}
          </button>
        </form>
      </div>

      {/* Información Actual */}
      {user?.direccion && (
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Dirección Actual</h3>
          <div style={{ color: 'var(--text-secondary)' }}>
            <p><strong>Dirección:</strong> {user.direccion}</p>
            <p><strong>Teléfono:</strong> {user.telefono}</p>
            <p><strong>Ubicación:</strong> {user.distrito}, {user.provincia}, {user.departamento}</p>
            {user.referencia && <p><strong>Referencia:</strong> {user.referencia}</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default DireccionForm;