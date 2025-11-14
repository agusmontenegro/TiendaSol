import { Box, TextField, Typography, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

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
                        <tr key={p._id}>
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
                                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5 }}>
                                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                        <IconButton
                                            onClick={() => actualizarCantidad(p._id, p.quantity - 1)}
                                            disabled={p.quantity <= 1}
                                            aria-label="disminuir cantidad"
                                            size="small"
                                            sx={{ padding: "4px" }}
                                        >
                                            <RemoveIcon fontSize="small" />
                                        </IconButton>

                                        <TextField
                                            type="number"
                                            value={p.quantity}
                                            onChange={(e) => {
                                                const value = parseInt(e.target.value, 10);
                                                if (value >= 1 && value <= p.stock) {
                                                    actualizarCantidad(p._id, value);
                                                }
                                            }}
                                            sx={{
                                                width: "60px",
                                                "& .MuiOutlinedInput-input": {
                                                    textAlign: "center",
                                                    padding: "6px 8px",
                                                    fontSize: "0.85rem",
                                                },
                                            }}
                                            inputProps={{
                                                min: 1,
                                                max: p.stock,
                                                "aria-label": "cantidad",
                                                style: { textAlign: "center" },
                                            }}
                                        />

                                        <IconButton
                                            onClick={() => actualizarCantidad(p._id, p.quantity + 1)}
                                            disabled={p.quantity >= p.stock}
                                            aria-label="aumentar cantidad"
                                            size="small"
                                            sx={{ padding: "4px" }}
                                        >
                                            <AddIcon fontSize="small" />
                                        </IconButton>
                                    </Box>

                                    <Typography
                                        variant="caption"
                                        sx={{ fontSize: "0.65rem", color: "#666", lineHeight: 1.2 }}
                                    >
                                        {p.stock - p.quantity} restantes
                                    </Typography>
                                </Box>


                            </td>
                            <td>${p.precio * p.quantity}</td>
                            <td className="col-eliminar">
                                <button className="btn-eliminar" onClick={() => eliminarProducto(p._id)}>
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
