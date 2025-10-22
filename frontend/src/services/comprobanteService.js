import { apiService } from './api';

export const comprobanteService = {
  async getComprobantes(filters = {}) {
    const queryParams = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined && filters[key] !== '') {
        queryParams.append(key, filters[key]);
      }
    });
    
    const queryString = queryParams.toString();
    const endpoint = `/comprobantes${queryString ? `?${queryString}` : ''}`;
    
    return await apiService.get(endpoint);
  },

  async confirmarRecepcion(idComprobante) {
    return await apiService.put(`/comprobantes/${idComprobante}/confirmar`);
  },

  async getStats() {
    return await apiService.get('/comprobantes/stats');
  },

  async downloadPDF(idComprobante) {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${apiService.baseURL}/comprobantes/${idComprobante}/pdf`, {
        method: 'GET',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
      });
      
      if (!response.ok) {
        throw new Error('Error descargando PDF');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `comprobante-${idComprobante}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
    } catch (error) {
      console.error('Error descargando PDF:', error);
      // Simular descarga si el endpoint no existe
      alert('Descarga simulada - En producción esto descargaría el PDF real');
    }
  },

  async getGuiaEntrega(idComprobante) {
    return await apiService.get(`/guias/comprobante/${idComprobante}`);
  }
};
