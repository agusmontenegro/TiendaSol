import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const obtenerNotificaciones = async (usuarioId, page = 1, limit = 10) => {
    try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
            `${BACKEND_URL}/usuarios/${usuarioId}/notificaciones`,
            {
                params: { page, limit },
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        throw error;
    }
};


export const marcarNotificacionComoLeida = async (id) => {
    try {
        const token = localStorage.getItem("token");

        const response = await axios.post(
            `${BACKEND_URL}/notificaciones/${id}`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        alert("Error al marcar notificación como leída: " + error);
        throw error;
    }
};