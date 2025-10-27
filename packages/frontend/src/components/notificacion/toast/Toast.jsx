import './Toast.css';
import { useNavigate } from 'react-router-dom';
import { useNotificaciones } from '../context/Context';
import React from 'react';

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
