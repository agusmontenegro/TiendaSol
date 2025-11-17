import { createContext, useContext, useState, useEffect } from 'react';
import { obtenerNotificaciones } from '../../../service/notificaciones';
import { useAuth } from "../../../context/AuthContext";
import React from 'react';

const NotificacionesContext = createContext();

export function NotificacionesProvider({ children }) {
    const [notificaciones, setNotificaciones] = useState([]);
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const { user } = useAuth();

    useEffect(() => {
        if (!user?._id) return;
        const cargar = async () => {
            try {
                const response = await obtenerNotificaciones(user._id, pagina, 10); 
                
                setNotificaciones(response.data || []);
                setTotalPaginas(response.totalPaginas > 0 ? response.totalPaginas : 1);
            } catch (err) {
                console.error("Error al cargar notificaciones", err);
            }
        };
        cargar(); 
    }, [user, pagina]); 

    const noLeidas = notificaciones.filter(n => n.leida === false || n.leida === "false").length;

    return (
        <NotificacionesContext.Provider value={{ 
            notificaciones, 
            setNotificaciones, 
            noLeidas,
            pagina,
            setPagina,
            totalPaginas
        }}>
            {children}
        </NotificacionesContext.Provider>
    );
}

export function useNotificaciones() {
    return useContext(NotificacionesContext);
}