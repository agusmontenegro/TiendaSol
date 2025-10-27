
import React, { useState, useEffect, useRef } from 'react';
import './Carrito.css';
import { products } from '../../mockdata/products.js'
import Spinner from '../../components/spinner/Spinner.jsx';

export default function Carrito() {
    const [productos, setProductos] = useState(products);
    const [codigo, setCodigo] = useState('');
    const [descuento, setDescuento] = useState(0);
    const [loading, setLoading] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [codigoValido, setCodigoValido] = useState(null);

    const handleComprar = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 1500);
    };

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
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 1500);
        if (codigo === 'OK') {
            setDescuento(0.1);
            setCodigoValido(true);
        } else {
            setDescuento(0);
            setCodigoValido(false);
        }
    };

    const mostrarInfo = (p) => {
        setSelectedProduct(p);
        setModalOpen(true);
    };

    const cerrarModal = () => {
        setModalOpen(false);
        setTimeout(() => setSelectedProduct(null), 300);
    };

    const subtotal = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
    const total = subtotal - subtotal * descuento;

    return (
        <div className="carrito-layout">
            {loading && <Spinner />}
            <div className="carrito-productos">
                <h2>Carrito de compras</h2>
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
                                        <span
                                            className="producto-nombre-link"
                                            onClick={() => mostrarInfo(p)}
                                            title={`Ver información de ${p.nombre}`}
                                        >
                                            {p.nombre}
                                        </span>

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
                    {/* Revisar esto para que quede prolijo, un label abajo del input y agregar un icono tipo tilde y cruz */}
                    {/* {codigoValido !== null && (
                        <p className={`mensaje-cupon ${codigoValido ? 'valido' : 'invalido'}`}>
                            {codigoValido ? 'Cupón aplicado con éxito' : 'Código inválido'}
                        </p>
                    )} */}
                    <button onClick={aplicarDescuento}>Aplicar</button>
                </div>

                <div className="resumen-item">
                    <span>Descuento</span>
                    <span>${Math.round(subtotal * descuento)}</span>
                </div>

                <div className="resumen-divider"></div>

                <div className="resumen-item" style={{ fontWeight: 'bold', fontSize: '18px' }}>
                    <span>Total</span>
                    <span>${Math.round(total)}</span>
                </div>

                <button className="comprar-btn" onClick={handleComprar}>Comprar</button>
            </div>

            <ProductInfoModal open={modalOpen} product={selectedProduct} onClose={cerrarModal} />
        </div>
    );
}

function ProductInfoModal({ open, product, onClose }) {
    const overlayRef = useRef(null);

    useEffect(() => {
        if (!open) return;

        function handleKey(e) {
            if (e.key === 'Escape') onClose();
        }
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [open, onClose]);

    if (!open || !product) return null;

    const vendedor = product.vendedor || product.seller || 'TiendaSol';

    return (
        <div className="modal-overlay" ref={overlayRef} onClick={(e) => { if (e.target === overlayRef.current) onClose(); }} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-card" role="document">
                <button className="modal-close-btn" onClick={onClose} aria-label="Cerrar detalles">✕</button>
                <div className="modal-content">
                    <div className="modal-left">
                        <img src={product.imagen} alt={product.nombre} className="modal-img" />
                    </div>

                    <div className="modal-right">
                        <h3 id="modal-title" className="modal-title">{product.nombre}</h3>
                        <p className="modal-price">${product.precio}</p>
                        <p className="modal-seller">Vende: <strong>{vendedor}</strong></p>

                        {product.descripcion && <p className="modal-desc">{product.descripcion}</p>}

                        <ul className="modal-attrs">
                            {product.sku && <li><strong>SKU:</strong> {product.sku}</li>}
                            {typeof product.stock !== 'undefined' && <li><strong>Stock:</strong> {product.stock}</li>}
                            {product.categoria && <li><strong>Categoría:</strong> {product.categoria}</li>}
                        </ul>

                        <div className="modal-actions">
                            <button className="btn-primary">Ir a la ficha</button>
                            <button className="btn-secondary" onClick={onClose}>Cerrar</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

