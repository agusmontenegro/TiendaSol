import { createContext, useContext, useState } from 'react';

const NotificacionesContext = createContext();

export function NotificacionesProvider({ children }) {
    const [notificaciones, setNotificaciones] = useState([]);
    const [contador, setContador] = useState(0);

    const incrementarContador = () => {
        setContador(prev => prev + 1);
    };


    const agregarNotificacion = (mensaje, tipo = 'info') => {
        const nueva = {
            id: Date.now(),
            mensaje,
            tipo,
            toastVisible: true
        };

        setNotificaciones(prev => [...prev, nueva]);
        setContador(prev => prev + 1);

        setTimeout(() => {
            setNotificaciones(prev =>
                prev.map(n =>
                    n.id === nueva.id ? { ...n, toastVisible: false } : n
                )
            );
        }, 3000);
    };

    const ocultarToast = (id) => {
        setNotificaciones(prev =>
            prev.map(n =>
                n.id === id ? { ...n, toastVisible: false } : n
            )
        );
    };

    const resetearContador = () => setContador(0);

    return (
        <NotificacionesContext.Provider value={{
            notificaciones,
            agregarNotificacion,
            ocultarToast,
            contador,
            incrementarContador,
            resetearContador
        }}>

            {children}
        </NotificacionesContext.Provider>
    );
}

export function useNotificaciones() {
    return useContext(NotificacionesContext);
}
