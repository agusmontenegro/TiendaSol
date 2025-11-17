import React from 'react';
import './Notificaciones.css';
import { useAuth } from "../../context/AuthContext";
import { marcarNotificacionComoLeida, obtenerNotificaciones } from '../../service/notificaciones';
import { useNotificaciones } from "../../components/notificacion/context/Context";
import { Pagination, Box, Typography } from '@mui/material';

export default function Notificaciones() {
    const { user } = useAuth();
    const {
        notificaciones,
        setNotificaciones,
        noLeidas,
        pagina,
        setPagina,
        totalPaginas,
        setTotalPaginas,
        setNoLeidas
    } = useNotificaciones();

    const marcarComoLeida = async (id) => {
        try {
            await marcarNotificacionComoLeida(id);

            const response = await obtenerNotificaciones(user._id, pagina, 10);
            setNotificaciones(response.data || []);
            setTotalPaginas(response.totalPaginas > 0 ? response.totalPaginas : 1);
            setNoLeidas(response.totalNoLeidas || 0);
        } catch (error) {
            alert("Error al marcar como leída: " + error);
        }
    };

    const handlePageChange = (event, newPage) => {
        setPagina(newPage);
    };

    return (
        <div className="notificaciones-layout">
            <h2>Notificaciones</h2>
            <ul>
                {notificaciones.map(n => {
                    const [titulo, ...detalleLineas] = n.mensaje.split("\n");
                    const detalle = detalleLineas.join("\n").trim();

                    return (
                        <li key={n._id} className={n.leida ? "leida" : "no-leida"}>
                            <div className="notificacion-contenido">
                                <strong className="notificacion-titulo">{titulo}</strong>
                                <p className="notificacion-detalle">{detalle}</p>
                            </div>
                            {!n.leida && (
                                <button
                                    className="markAsRead-btn"
                                    onClick={() => marcarComoLeida(n._id)}
                                >
                                    Marcar como leída
                                </button>
                            )}
                        </li>
                    );
                })}
            </ul>

            {totalPaginas > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                    <Pagination
                        count={totalPaginas}
                        page={pagina}
                        onChange={handlePageChange}
                        color="primary"
                    />
                </Box>
            )}

            {notificaciones.length === 0 && !user?._id && (
                <Typography color="text.secondary" sx={{ textAlign: 'center' }}>
                    No hay notificaciones disponibles.
                </Typography>
            )}
        </div>
    );
}
