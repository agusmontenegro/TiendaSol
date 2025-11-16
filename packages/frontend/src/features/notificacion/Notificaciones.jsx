import { useEffect } from 'react';
import './Notificaciones.css';
import { useAuth } from "../../context/AuthContext";
import { obtenerNotificaciones, marcarNotificacionComoLeida } from '../../service/notificaciones';
import { useNotificaciones } from "../../components/notificacion/context/Context";

export default function Notificaciones() {
    const { user } = useAuth();
    const { notificaciones, setNotificaciones } = useNotificaciones();

    useEffect(() => {
        if (!user?._id) return;

        const cargarNotificaciones = async () => {
            try {
                const response = await obtenerNotificaciones(user._id);
                setNotificaciones(response.data || []);
            } catch (error) {
                alert("Error al cargar notificaciones: " + error);
            }
        };

        cargarNotificaciones();
    }, [user, setNotificaciones]);

    const marcarComoLeida = async (id) => {
        try {
            await marcarNotificacionComoLeida(id);
            setNotificaciones(prev =>
                prev.map(n => n._id === id ? { ...n, leida: "true" } : n)
            );
        } catch (error) {
            alert("Error al marcar como leída: " + error);
        }
    };

    return (
        <div className="notificaciones-layout">
            <h2>Notificaciones</h2>
            <ul>
                {notificaciones.map(n => {
                    const [titulo, ...detalleLineas] = n.mensaje.split("\n");
                    const detalle = detalleLineas.join("\n").trim();

                    return (
                        <li key={n._id} className={n.leida === "true" ? "leida" : "no-leida"}>
                            <div className="notificacion-contenido">
                                <strong className="notificacion-titulo">{titulo}</strong>
                                <p className="notificacion-detalle">{detalle}</p>
                            </div>
                            {n.leida === "false" && (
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
        </div>
    );
}
