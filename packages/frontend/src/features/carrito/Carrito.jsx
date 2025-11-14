import './Carrito.css';
import Spinner from '../../components/spinner/Spinner.jsx';
import CarritoItems from '../../components/carrito/items/Items.jsx';
import CarritoSummary from '../../components/carrito/summary/Summary.jsx';
import { useCarrito } from '../../context/CartContext.jsx';
import { useNavigate } from "react-router-dom";
import { crearPedido } from "../../service/pedidos.js";
import { useAuth } from "../../context/AuthContext.jsx";


export default function Carrito() {
    const { state, actualizarCantidad, eliminarProducto, loading, vaciarCarrito } = useCarrito();
    const productos = state.items;

    const { user } = useAuth();

    const handleComprar = async () => {
        // setLoading(true);

        try {
            const pedido = await crearPedido({
                compradorId: user._id,
                items: productos.map(p => ({
                    productoId: p._id,
                    cantidad: p.quantity,
                })),
                direccionEntrega: {
                    calle: "Av Alte Brown",
                    altura: "1234",
                    codigoPostal: "1834",
                    ciudad: "CABA",
                    provincia: "Buenos Aires",
                    pais: "Argentina",
                },
                moneda: "peso_arg",
            });

            alert("Pedido creado: " + pedido);
            alert("¡Pedido creado con éxito!");
            vaciarCarrito();
        } catch (error) {
            alert("Hubo un problema al crear el pedido");
        } finally {
            // setLoading(false);
        }
    };

    const navigate = useNavigate();

    const mostrarInfo = (producto) => {
        navigate(`/producto/${producto._id}`);
    };

    const total = productos.reduce((acc, p) => acc + p.precio * p.quantity, 0);

    const actualizarCantidadValidada = (itemId, newQuantity) => {
        const stockDisponible = state.stockPorProducto[itemId];

        if (typeof stockDisponible === "number" && newQuantity > stockDisponible) {
            return;
        }

        if (newQuantity < 1) return;

        actualizarCantidad(itemId, newQuantity);
    };


    return (
        <div className="carrito-layout" >
            {loading && <Spinner />}
            <CarritoItems
                productos={productos}
                actualizarCantidad={actualizarCantidadValidada}
                eliminarProducto={eliminarProducto}
                mostrarInfo={mostrarInfo}
            />
            <CarritoSummary
                productos={productos}
                total={total}
                handleComprar={handleComprar}
            />
        </div >
    );
}