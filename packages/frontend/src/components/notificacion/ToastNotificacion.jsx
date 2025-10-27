import './ToastNotificacion.css';
import React, { useNavigate } from 'react-router-dom';

export default function ToastNotification({ mensaje, tipo = "info", onClose }) {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/notificaciones');
        onClose();
    };

    return (
        <div className={`toast ${tipo}`} onClick={handleClick}>
            <span>{mensaje}</span>
            <button onClick={(e) => { e.stopPropagation(); onClose(); }}>×</button>
        </div>
    );
}
