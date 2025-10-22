import { apiService } from './api';

export const archivoService = {
    async uploadArchivos(idComprobante, archivos) {
        const formData = new FormData();
        
        // Agregar archivos al FormData
        archivos.forEach(archivo => {
            formData.append('archivos', archivo);
        });

        const response = await fetch(`${apiService.baseURL}/archivos/comprobante/${idComprobante}/upload`, {
            method: 'POST',
            body: formData,
            // No establecer Content-Type, el navegador lo hará automáticamente
        });

        if (!response.ok) {
            throw new Error('Error subiendo archivos');
        }

        return await response.json();
    },

    async getArchivosComprobante(idComprobante) {
        return await apiService.get(`/archivos/comprobante/${idComprobante}`);
    },

    async downloadArchivo(idArchivo) {
        const response = await fetch(`${apiService.baseURL}/archivos/download/${idArchivo}`);
        
        if (!response.ok) {
            throw new Error('Error descargando archivo');
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        
        // Obtener nombre del archivo del header
        const contentDisposition = response.headers.get('Content-Disposition');
        let filename = 'archivo_descargado';
        if (contentDisposition) {
            const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
            if (filenameMatch) {
                filename = filenameMatch[1];
            }
        }
        
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    },

    async previewArchivo(idArchivo) {
        const url = `${apiService.baseURL}/archivos/preview/${idArchivo}`;
        window.open(url, '_blank');
    },

    async deleteArchivo(idArchivo) {
        return await apiService.delete(`/archivos/${idArchivo}`);
    }
};