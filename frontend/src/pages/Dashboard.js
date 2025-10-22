import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { comprobanteService } from '../services/comprobanteService';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalComprobantes: 0,
    pendientes: 0,
    enviados: 0,
    recibidos: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await comprobanteService.getStats();
      setStats(data);
    } catch (error) {
      console.error('Error cargando estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Panel de Control</h1>
          <p className="card-subtitle">
            Resumen de tus comprobantes y estado de envíos
          </p>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-number">{stats.totalComprobantes}</span>
          <span className="stat-label">Total Comprobantes</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{stats.pendientes}</span>
          <span className="stat-label">Pendientes</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{stats.enviados}</span>
          <span className="stat-label">Enviados</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{stats.recibidos}</span>
          <span className="stat-label">Recibidos</span>
        </div>
      </div>

      {/* Acciones Rápidas */}
      <div className="actions-grid">
        <div className="action-card">
          <div className="action-icon">📋</div>
          <h3 className="action-title">Mis Comprobantes</h3>
          <p className="action-description">
            Revisa el estado de todos tus comprobantes, confirma la recepción 
            y descarga los documentos digitales.
          </p>
          <Link to="/comprobantes" className="btn btn-primary">
            Ver Comprobantes
          </Link>
        </div>
        
        <div className="action-card">
          <div className="action-icon">🏠</div>
          <h3 className="action-title">Dirección de Envío</h3>
          <p className="action-description">
            Actualiza tu información de contacto y dirección para el envío 
            de comprobantes físicos y comunicaciones importantes.
          </p>
          <Link to="/direccion" className="btn btn-primary">
            Gestionar Dirección
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;