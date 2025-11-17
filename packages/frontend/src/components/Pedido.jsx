import React, { useState } from "react";
import "./pedido.css";
import { format } from 'date-fns';
import ModalItems from "./ModalItems";
import ModalConfirmacionCancelacion from "./ModalCancel";
import { actualizarEstadoPedido } from "../service/pedidos";
import { useAuth } from "../context/AuthContext";
import { Snackbar, Alert } from '@mui/material'; // Importaciones de MUI necesarias


export default function Pedido({pedido}){
    const [open, setOpen] = useState(false);
    const [openCancelModal, setOpenCancelModal] = useState(false);
    
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' }); 
    
    const {token} = useAuth();
    
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const handleCancelModal = () => {setOpenCancelModal(true)};
    const handleCloseCancelModal = ()=>{setOpenCancelModal(false)};

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbar({ ...snackbar, open: false });
    };

    const handleCancelOrder = async() =>{ 
        try {
            const status = await actualizarEstadoPedido(
                token,
                "cancelado", 
                "El comprador elige cancelar el pedido",
                pedido._id
            );
            
            if (status === 200) { 
                setSnackbar({ 
                    open: true, 
                    message: "¡Tu pedido fue cancelado exitosamente!", 
                    severity: 'success' 
                });
            }

        } catch (error) {
            console.error("Error al cancelar el pedido:", error);
            setSnackbar({ 
                open: true, 
                message: "Error al cancelar el pedido. El estado actual no lo permite.", 
                severity: 'error' 
            });
        } finally {
            handleCloseCancelModal();
        }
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
                {pedido.estado.toLowerCase() !== 'cancelado' && (
                    <button className="cancel-btn" onClick={handleCancelModal}>
                        Cancelar pedido
                    </button>
                )}
            </section>
            
            <ModalConfirmacionCancelacion 
                open={openCancelModal} 
                onClose={handleCloseCancelModal} 
                estadoPedido={pedido.estado} 
                onConfirmCancel={handleCancelOrder}
            />
            
            <ModalItems open={open} handleClose={handleClose} pedido={pedido} />
            
            <Snackbar 
                open={snackbar.open} 
                autoHideDuration={6000} 
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert 
                    onClose={handleCloseSnackbar} 
                    severity={snackbar.severity} 
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </>
    )
}