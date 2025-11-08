import React from "react";
import './HistorialPedidos.css';
import Pedido from "./Pedido";


export default function HistorialPedidos({pedidos}){
    return(
    <div className="historial-container">
      <h3>Historial de Pedidos:</h3>
      <section className="pedidos-container">
        {pedidos?.length ? (
            pedidos.map((p) => <Pedido key={p.id} pedido={p} />)
            ) : (<p>No hay pedidos registrados.</p>)}
      </section>
    </div>
  );

}