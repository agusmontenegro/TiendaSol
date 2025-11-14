import { createContext, useContext, useState, useEffect } from 'react';
import { obtenerNotificaciones } from '../../../service/notificaciones';
import { useAuth } from "../../../context/AuthContext";

const NotificacionesContext = createContext();

export function NotificacionesProvider({ children }) {
    const [notificaciones, setNotificaciones] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        if (!user?._id) return;
        const cargar = async () => {
            try {
                const response = await obtenerNotificaciones(user._id);
                setNotificaciones(response.data || []);
            } catch (err) {
                console.error("Error al cargar notificaciones", err);
            }
        };
        cargar();
    }, [user]);

    const noLeidas = notificaciones.filter(n => n.leida === false || n.leida === "false").length;

    return (
        <NotificacionesContext.Provider value={{ notificaciones, setNotificaciones, noLeidas }}>
            {children}
        </NotificacionesContext.Provider>
    );
}

export function useNotificaciones() {
    return useContext(NotificacionesContext);
}
