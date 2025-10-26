import React from "react";
import "./pedido.css"

export default function Pedido({pedido}){
    return(<section className="pedido">
        <div>
            <strong>Pedido:</strong> {pedido.id}
        </div>
        <div>
            <strong>Creado: </strong> {pedido.fecha}
        </div>
        <div>
            <strong>Total:</strong> ${pedido.total}
        </div>
        <div>
            <strong>Estado:</strong> {pedido.estado}
        </div>
        <div>
            <strong>Direccion de entrega:</strong> {pedido.direccion}
        </div>
        <button>
            Ver items
        </button>
    </section>)
}