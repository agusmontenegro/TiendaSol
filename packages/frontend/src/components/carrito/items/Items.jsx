export default function CarritoItems({ productos, actualizarCantidad, eliminarProducto, mostrarInfo }) {
    return (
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
    );
}
