import React from "react";
import './HistorialPedidos.css';
import Pedido from "./Pedido";
import { useAuth } from "../context/AuthContext";
import { useHistorialDePedidos } from "../hooks/useHistorialPedidos";

export default function HistorialPedidos(){
    const {token} = useAuth();
    const { historial, loading, error } = useHistorialDePedidos(token);
    return(
    <div className="historial-container">
      <h3>Historial de Pedidos:</h3>
      <section className="pedidos-container">
        {historial?.length ? (
            historial.map((p) => <Pedido key={p.id} pedido={p} />)
            ) : (<p>No hay pedidos registrados.</p>)}
      </section>
    </div>
  );

}