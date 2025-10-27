import React, { useState } from 'react';
import './Notificaciones.css';

export default function Notificaciones() {
    const [notificaciones, setNotificaciones] = useState([
        { id: 1, texto: "Tu pedido fue confirmado", leida: false },
        { id: 2, texto: "Nuevo descuento en Zapatillas", leida: true },
        { id: 3, texto: "Tu carrito sigue disponible", leida: false },
    ]);

    const marcarComoLeida = (id) => {
        setNotificaciones(prev =>
            prev.map(n => n.id === id ? { ...n, leida: true } : n)
        );
    };

    return (
        <div className="notificaciones-layout">
            <h2>Notificaciones</h2>
            <ul>
                {notificaciones.map(n => (
                    <li key={n.id} className={n.leida ? "leida" : "no-leida"}>
                        <span>{n.texto}</span>
                        {!n.leida && (
                            <button className='markAsRead-btn' onClick={() => marcarComoLeida(n.id)}>Marcar como leída</button>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
