import { apiService } from './api';

export const clienteService = {
  async actualizarDireccion(direccionData) {
    return await apiService.put('/clientes/direccion', direccionData);
  }
};