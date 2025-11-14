import './Carrito.css';
import Spinner from '../../components/spinner/Spinner.jsx';
import CarritoItems from '../../components/carrito/items/Items.jsx';
import CarritoSummary from '../../components/carrito/summary/Summary.jsx';
import { useCarrito } from '../../context/CartContext.jsx';
import { useNavigate } from "react-router-dom";
import CheckoutModal from "../../components/checkoutModal/CheckoutModal.jsx";
import { useState } from 'react';

export default function Carrito() {
    const { state, actualizarCantidad, eliminarProducto, loading } = useCarrito();
    const [mostrarModal, setMostrarModal] = useState(false);
    const productos = state.items;

    const navigate = useNavigate();

    const handleComprar = async () => {
        setMostrarModal(true);
    };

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
            <CheckoutModal open={mostrarModal} onClose={() => setMostrarModal(false)} />
        </div >
    );
}