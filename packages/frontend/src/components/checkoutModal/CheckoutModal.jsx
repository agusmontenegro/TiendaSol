import { useState } from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Grid,
    TextField,
    Typography,
    CircularProgress,
    Divider,
} from "@mui/material";
import { useAuth } from "../../context/AuthContext";
import { useCarrito } from "../../context/CartContext";
import { crearPedido } from "../../service/pedidos";

export default function CheckoutModal({ open, onClose }) {
    const { user } = useAuth();
    const { state, vaciarCarrito } = useCarrito();
    const productos = state.items;

    const [direccion, setDireccion] = useState({
        calle: "",
        altura: "",
        codigoPostal: "",
        ciudad: "",
        provincia: "",
        pais: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setDireccion({ ...direccion, [e.target.name]: e.target.value });
    };

    const handleConfirmar = async () => {
        if (!direccion.calle || !direccion.altura || !direccion.ciudad) {
            alert("Por favor completá todos los campos obligatorios");
            return;
        }

        setLoading(true);
        try {
            await crearPedido({
                compradorId: user._id,
                items: productos.map((p) => ({
                    productoId: p._id,
                    cantidad: p.quantity,
                })),
                direccionEntrega: direccion,
                moneda: "peso_arg",
            });

            alert("¡Pedido creado con éxito!");
            vaciarCarrito();
            onClose();
        } catch (error) {
            alert("Error al crear el pedido");
        } finally {
            setLoading(false);
        }
    };

    const total = productos.reduce((acc, p) => acc + p.precio * p.quantity, 0);

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Finalizar compra</DialogTitle>
            <DialogContent dividers>
                <Typography variant="h6" gutterBottom>
                    Resumen del pedido
                </Typography>
                <Box mb={2}>
                    {productos.map((p) => (
                        <Typography key={p._id} variant="body2">
                            {p.nombre} x {p.quantity} — ${p.precio * p.quantity}
                        </Typography>
                    ))}
                    <Divider sx={{ my: 1 }} />
                    <Typography variant="subtitle1">
                        <strong>Total:</strong> ${total}
                    </Typography>
                </Box>

                <Typography variant="h6" gutterBottom>
                    Dirección de entrega
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            label="Calle"
                            name="calle"
                            fullWidth
                            value={direccion.calle}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            label="Altura"
                            name="altura"
                            fullWidth
                            value={direccion.altura}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            label="Código Postal"
                            name="codigoPostal"
                            fullWidth
                            value={direccion.codigoPostal}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            label="Ciudad"
                            name="ciudad"
                            fullWidth
                            value={direccion.ciudad}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            label="Provincia"
                            name="provincia"
                            fullWidth
                            value={direccion.provincia}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField
                            label="País"
                            name="pais"
                            fullWidth
                            value={direccion.pais}
                            onChange={handleChange}
                        />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="">
                    Cancelar
                </Button>
                <Button
                    onClick={handleConfirmar}
                    variant="contained"
                    color="primary"
                    disabled={loading}
                >
                    {loading ? <CircularProgress size={24} /> : "Confirmar pedido"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
