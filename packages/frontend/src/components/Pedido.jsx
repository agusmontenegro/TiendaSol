import React, { useState } from "react";
import "./pedido.css"
import { format } from 'date-fns';
import ModalItems from "./ModalItems";
import ModalConfirmacionCancelacion from "./ModalCancel";
import { actualizarEstadoPedido } from "../service/pedidos";
import { useAuth } from "../context/AuthContext";

export default function Pedido({pedido}){
    const [open, setOpen] = useState(false)
    const [openCancelModal, setOpenCancelModal] = useState(false)
    const  {token} = useAuth()
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const handleCancelModal = () => {setOpenCancelModal(true)};
    const handleCloseCancelModal = ()=>{setOpenCancelModal(false)};
    const handleCancelOrder = async() =>{ 
        await actualizarEstadoPedido(token,"cancelado", "El comprador elige cancelar el pedido",pedido._id)
        handleCloseCancelModal()
    }


    return(
        <>
            <section className="pedido">
                <div>
                    <strong>Pedido:</strong> {pedido._id}
                </div>
                <div>
                    <strong>Creado: </strong> { format(new Date(pedido.fechaDeCreacion), 'dd/MM/yyyy')}
                </div>
                <div>
                    <strong>Total:</strong> ${pedido.total}
                </div>
                <div>
                    <strong>Estado:</strong> {pedido.estado.toUpperCase()}
                </div>
                <div>
                    <strong>Direccion de entrega:</strong> {pedido.direccionEntrega.calle + " " +pedido.direccionEntrega.altura}
                </div>
                <button onClick={handleOpen}>
                    Ver items
                </button>
                <button className="cancel-btn" onClick={handleCancelModal}>
                    Cancelar pedido
                </button>
            </section>
            <ModalConfirmacionCancelacion open={openCancelModal} onClose={handleCloseCancelModal} estadoPedido={pedido.estado} onConfirmCancel={handleCancelOrder}/>
            <ModalItems open={open} handleClose={handleClose} pedido={pedido} />
        </>
    )
}