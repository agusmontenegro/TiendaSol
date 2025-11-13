import React, { useState } from "react";
import "./pedido.css"
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import ModalItems from "./ModalItems";

export default function Pedido({pedido}){
    const [open, setOpen] = useState(false)
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);


    return(
        <>
            <section className="pedido">
                <div>
                    <strong>Pedido:</strong> {pedido._id}
                </div>
                <div>
                    <strong>Creado: </strong> {pedido.fechaDeCreacion}
                </div>
                <div>
                    <strong>Total:</strong> ${pedido.total}
                </div>
                <div>
                    <strong>Estado:</strong> {pedido.estado}
                </div>
                <div>
                    <strong>Direccion de entrega:</strong> {pedido.direccionEntrega.calle + " " +pedido.direccionEntrega.altura}
                </div>
                <button onClick={handleOpen}>
                    Ver items
                </button>
            </section>
        
            <ModalItems open={open} handleClose={handleClose} pedido={pedido} />
        </>
    )
}