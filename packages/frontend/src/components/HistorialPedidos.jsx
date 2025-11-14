import React from "react";
import './HistorialPedidos.css';
import Pedido from "./Pedido";
import { useAuth } from "../context/AuthContext";
import { useHistorialDePedidos } from "../hooks/useHistorialPedidos";
import Spinner from "./spinner/Spinner"

export default function HistorialPedidos(){
    const {token} = useAuth();
    const { historial, loading, error } = useHistorialDePedidos(token);
    return(
    <div className="historial-container">
      <h3>Historial de Pedidos:</h3>
      <section className="pedidos-container">
        {loading && <Spinner/>}
        {historial !== null? (
            historial.map((p) => <Pedido key={p.id} pedido={p} />)
            ):(<p>{error!==null?"No hay pedidos registrados.":error}</p>)}
        
      </section>
    </div>
  );

}