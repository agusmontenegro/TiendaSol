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
    Snackbar,
    Alert,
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
    const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "info" });

    const handleChange = (e) => {
        setDireccion({ ...direccion, [e.target.name]: e.target.value });
    };

    const handleConfirmar = async () => {
        if (!direccion.calle || !direccion.altura || !direccion.ciudad) {
            setSnackbar({ open: true, message: "Por favor completá todos los campos obligatorios", severity: "warning" });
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

            setSnackbar({ open: true, message: "¡Pedido creado con éxito! Recibirás una notificación cuando el vendedor confirme el envío", severity: "success" });
            vaciarCarrito();
            onClose();
        } catch (error) {
            setSnackbar({ open: true, message: "Error al crear el pedido", severity: "error" });
        } finally {
            setLoading(false);
        }
    };

    const total = productos.reduce((acc, p) => acc + p.precio * p.quantity, 0);

    return (
        <>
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
                        {Object.keys(direccion).map((campo) => (
                            <Grid item xs={12} sm={6} key={campo}>
                                <TextField
                                    label={campo.charAt(0).toUpperCase() + campo.slice(1)}
                                    name={campo}
                                    fullWidth
                                    value={direccion[campo]}
                                    onChange={handleChange}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancelar</Button>
                    <Button
                        onClick={handleConfirmar}
                        variant="contained"
                        color="primary"
                        disabled={loading}
                    >
                        {loading ? <CircularProgress size={24} /> : "Realizar pedido"}
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </>
    );
}
