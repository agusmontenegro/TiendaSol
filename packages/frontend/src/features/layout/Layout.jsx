import { Outlet } from 'react-router';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';
import ToastNotificacion from '../../components/notificacion/toast/Toast';
import { useNotificaciones } from '../../components/notificacion/context/Context';
import React from 'react';

export default function Layout() {
    const { notificaciones, ocultarToast } = useNotificaciones();

    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />

            <div className="toast-container">
                {notificaciones
                    .filter(n => n.toastVisible)
                    .map(n => (
                        <ToastNotificacion
                            key={n.id}
                            mensaje={n.mensaje}
                            tipo={n.tipo}
                            onClose={() => ocultarToast(n.id)}
                        />
                    ))}
            </div>
        </>
    );
}
