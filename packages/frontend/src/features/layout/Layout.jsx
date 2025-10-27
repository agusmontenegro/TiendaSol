import { Outlet } from 'react-router';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ToastNotificacion from '../../components/notificacion/ToastNotificacion';
import { useNotificaciones } from '../../components/notificacion/Context';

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
