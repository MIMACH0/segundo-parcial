const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const archivoRoutes = require('./routes/archivos');
require('dotenv').config();

const comprobanteRoutes = require('./routes/comprobantes');
const clienteRoutes = require('./routes/clientes');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/comprobantes', comprobanteRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/archivos', archivoRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Gestión Comprobantes API - SIN AUTENTICACIÓN'
  });
});

// Test endpoint
app.get('/api/test', async (req, res) => {
  try {
    const db = require('./config/database');
    const [comprobantes] = await db.execute('SELECT COUNT(*) as total FROM comprobantes');
    res.json({ 
      message: 'Backend funcionando correctamente',
      comprobantes: comprobantes[0].total,
      database: 'Conectada'
    });
  } catch (error) {
    res.status(500).json({ error: 'Error de base de datos: ' + error.message });
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error('❌ Error global:', err.stack);
  res.status(500).json({ 
    error: 'Error interno del servidor',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint no encontrado' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🧪 Test: http://localhost:${PORT}/api/test`);
  console.log(`📦 Comprobantes: http://localhost:${PORT}/api/comprobantes`);
});

