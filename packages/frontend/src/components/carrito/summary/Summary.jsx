export default function CarritoSummary({
    subtotal,
    total,
    codigo,
    setCodigo,
    aplicarDescuento,
    codigoValido,
    descuento,
    handleComprar
}) {
    return (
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
                <span>${Math.round(subtotal * descuento)}</span>
            </div>

            <div className="resumen-divider"></div>

            <div className="resumen-item resumen-total">
                <span>Total</span>
                <span>${Math.round(total)}</span>
            </div>

            <button className="comprar-btn" onClick={handleComprar}>Comprar</button>
        </div>
    );
}
