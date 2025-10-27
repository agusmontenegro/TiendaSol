import { Outlet } from 'react-router';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';
import ToastNotificacion from '../../components/notificacion/toast/Toast';
import { useNotificaciones } from '../../components/notificacion/context/Context';

export default function Layout() {
    const { notificaciones, ocultarToast } = useNotificaciones();

<<<<<<< HEAD
import "./Layout.css"

export default function Layout() {
    return (
        <div className="layout-container">
            <Navbar />
            <main className="layout-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}
=======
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
>>>>>>> 6fac80a1a328d43e364192b90b4f6aded92ee9e1
