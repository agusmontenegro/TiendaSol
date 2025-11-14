export default function CarritoSummary({
    productos,
    total,
    handleComprar
}) {
    return (
        <div className="carrito-resumen">
            <h3>Resumen de compra</h3>
            <div className="resumen-divider"></div>

            <span>Productos ({productos.length})</span>

            <div className="resumen-divider"></div>

            <div className="resumen-item resumen-total">
                <span>Total</span>
                <span>${Math.round(total)}</span>
            </div>

            <button className="comprar-btn" onClick={handleComprar}>Comprar</button>
        </div>
    );
}
