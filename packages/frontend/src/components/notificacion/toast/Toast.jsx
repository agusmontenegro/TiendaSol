<<<<<<< HEAD:packages/frontend/src/components/notificacion/ToastNotificacion.jsx
import './ToastNotificacion.css';
import React, { useNavigate } from 'react-router-dom';
=======
import './Toast.css';
import { useNavigate } from 'react-router-dom';
import { useNotificaciones } from '../context/Context';
>>>>>>> 6fac80a1a328d43e364192b90b4f6aded92ee9e1:packages/frontend/src/components/notificacion/toast/Toast.jsx

export default function ToastNotificacion({ mensaje, tipo = "info", onClose }) {
    const navigate = useNavigate();
    const { resetearContador } = useNotificaciones();

    const handleClick = () => {
        navigate('/notificaciones');
        resetearContador();
        onClose();
    };

    return (
        <div className={`toast ${tipo}`} onClick={handleClick}>
            <span>{mensaje}</span>
            <button onClick={(e) => { e.stopPropagation(); onClose(); }}>×</button>
        </div>
    );
}
