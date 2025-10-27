
import React, { useState, useEffect } from 'react';
import './Carrito.css';
import ToastNotification from '../../components/notificacion/ToastNotificacion.jsx';


export default function Carrito() {
    const [productos, setProductos] = useState([
        {
            id: 1,
            nombre: 'Auriculares',
            precio: 1000,
            cantidad: 2,
            imagen: 'https://http2.mlstatic.com/D_Q_NP_2X_883790-MLA95352735327_102025-I.webp'
        },
        {
            id: 2,
            nombre: 'Zapatillas Nike',
            precio: 27999,
            cantidad: 1,
            imagen: 'https://nikearprod.vteximg.com.br/arquivos/ids/1643309-200-200/DX4215-005_4_D_PREM.jpg'
        },
        {
            id: 3,
            nombre: 'Reloj Smart',
            precio: 15999,
            cantidad: 3,
            imagen: 'https://http2.mlstatic.com/D_Q_NP_2X_772197-MLA92488390817_092025-P.webp'
        },
        {
            id: 4,
            nombre: 'Reloj Smart Samsung',
            precio: 4999,
            cantidad: 1,
            imagen: 'https://http2.mlstatic.com/D_Q_NP_2X_697643-MLA94915192520_102025-P.webp'
        },
        {
            id: 5,
            nombre: 'Reloj SH Smart',
            precio: 8999,
            cantidad: 2,
            imagen: 'https://http2.mlstatic.com/D_Q_NP_2X_817948-MLA89459851503_082025-P.webp'
        }
    ]);

    const [codigo, setCodigo] = useState('');
    const [descuento, setDescuento] = useState(0);
    const [notificaciones, setNotificaciones] = useState([]);


    useEffect(() => {
        const intervalo = setInterval(() => {
            const nueva = {
                id: Date.now(),
                mensaje: "Te llegó una nueva notificación",
                tipo: "info"
            };

            setNotificaciones(prev => {
                const actualizadas = [...prev, nueva];
                return actualizadas.slice(-10);
            });

            setTimeout(() => {
                setNotificaciones(prev => prev.filter(n => n.id !== nueva.id));
            }, 3000);
        }, 10000);

        return () => clearInterval(intervalo);
    }, []);

    const actualizarCantidad = (id, delta) => {
        setProductos(prev =>
            prev.map(p =>
                p.id === id
                    ? { ...p, cantidad: Math.max(1, p.cantidad + delta) }
                    : p
            )
        );
    };

    const eliminarProducto = (id) => {
        setProductos(prev => prev.filter(p => p.id !== id));
    };

    const aplicarDescuento = () => {
        if (codigo === 'DESCUENTO10') {
            setDescuento(0.1);
        } else {
            setDescuento(0);
            alert('Código inválido');
        }
    };

    const subtotal = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
    const total = subtotal - subtotal * descuento;


    return (
        <div className="carrito-layout">
            <div className="carrito-productos">
                <h2>Carrito de compras 🛒</h2>
                <table className="tabla-productos">
                    <thead>
                        <tr>
                            <th className="col-nombre">Producto</th>
                            <th className="col-precio">Precio</th>
                            <th className="col-cantidad">Cantidad</th>
                            <th className="col-subtotal">Subtotal</th>
                            <th className="col-eliminar"></th>
                        </tr>
                    </thead>

                    <tbody>
                        {productos.map(p => (
                            <tr key={p.id}>
                                <td>
                                    <div className="producto-info">
                                        <img src={p.imagen} alt={p.nombre} className="producto-img" />
                                        <span>{p.nombre}</span>
                                    </div>
                                </td>
                                <td>${p.precio}</td>
                                <td>
                                    <div className="cantidad-control">
                                        <button onClick={() => actualizarCantidad(p.id, -1)}>-</button>
                                        <span>{p.cantidad}</span>
                                        <button onClick={() => actualizarCantidad(p.id, 1)}>+</button>
                                    </div>
                                </td>
                                <td>${p.precio * p.cantidad}</td>
                                <td className="col-eliminar">
                                    <button className="btn-eliminar" onClick={() => eliminarProducto(p.id)}>
                                        <i className="bi bi-trash3"></i>
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="carrito-resumen">
                <h3>Resumen de compra</h3>
                <div className="resumen-divider"></div>
                <div className="resumen-item">
                    <span>Subtotal</span>
                    <span>${subtotal}</span>
                </div>

                <div className="codigo-descuento">
                    <input
                        type="text"
                        placeholder="¿Tenés un cupón? Usalo acá"
                        value={codigo}
                        onChange={(e) => setCodigo(e.target.value)}
                    />
                    <button onClick={aplicarDescuento}>Aplicar</button>
                </div>

                <div className="resumen-item">
                    <span>Descuento</span>
                    <span>${subtotal * descuento}</span>
                </div>

                <div className="resumen-divider"></div>

                <div className="resumen-item" style={{ fontWeight: 'bold', fontSize: '18px' }}>
                    <span>Total</span>
                    <span>${total}</span>
                </div>

                <button className="comprar-btn">Comprar</button>
            </div>

            <div className="toast-container">
                {notificaciones.map(n => (
                    <ToastNotification
                        key={n.id}
                        mensaje={n.mensaje}
                        tipo={n.tipo}
                        onClose={() =>
                            setNotificaciones(prev => prev.filter(item => item.id !== n.id))
                        }
                    />
                ))}
            </div>


        </div>
    );
}
