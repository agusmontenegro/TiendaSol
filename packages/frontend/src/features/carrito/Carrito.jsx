import './Carrito.css';
import Spinner from '../../components/spinner/Spinner.jsx';
import CarritoItems from '../../components/carrito/items/Items.jsx';
import CarritoSummary from '../../components/carrito/summary/Summary.jsx';
import { useCarrito } from '../../context/CartContext.jsx';
import { useNavigate } from "react-router-dom";


export default function Carrito() {
    const { state, actualizarCantidad, eliminarProducto, loading, vaciarCarrito } = useCarrito();
    const productos = state.items;

    const handleComprar = async () => {
        // setLoading(true);

        // try {
        //     const res = await fetch("/api/pedido", {
        //         method: "POST",
        //         headers: {
        //             "Content-Type": "application/json",
        //             Authorization: `Bearer ${localStorage.getItem("token")}`,
        //         },
        //         body: JSON.stringify({
        //             productos: productos.map(p => ({
        //                 productoId: p._id,
        //                 cantidad: p.quantity,
        //             })),
        //         }),
        //     });

        //     const data = await res.json();

        //     if (!res.ok) throw new Error(data.message || "Error al crear el pedido");

        //     console.log("Pedido creado:", data);
        //     alert("¡Pedido creado con éxito!");
        //     vaciarCarrito();
        // } catch (error) {
        //     console.error("Error al crear pedido:", error);
        //     alert("Hubo un problema al crear el pedido");
        // } finally {
        //     setLoading(false);
        // }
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