import './ToastNotificacion.css';
import { useNavigate } from 'react-router-dom';

export default function ToastNotification({ mensaje, tipo = "info", onClose }) {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/notificaciones'); // ajustá la ruta según tu app
        onClose(); // opcional: cerrá el toast al navegar
    };

    return (
        <div className={`toast ${tipo}`} onClick={handleClick}>
            <span>{mensaje}</span>
            <button onClick={(e) => { e.stopPropagation(); onClose(); }}>×</button>
        </div>
    );
}
