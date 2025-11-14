import React from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  Typography, 
  Box 
} from '@mui/material';

export default function ModalConfirmacionCancelacion({ 
                                                        open, 
                                                        estadoPedido, 
                                                        onClose, 
                                                        onConfirmCancel 
                                                        })
{
                                                        
  const isCancelDisabled = estadoPedido === "enviado" || estadoPedido === "cancelado";
  
  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <DialogTitle id="modal-title">
        {isCancelDisabled ? "Acción no Permitida" : "¿Confirmar Cancelación?"}
      </DialogTitle>
      
      <DialogContent dividers>
        {isCancelDisabled ? (
          <Box sx={{ p: 2, backgroundColor: '#ffebee', borderLeft: '5px solid #d32f2f' }}>
            <Typography variant="h6" color="error" gutterBottom>
              No es posible cancelar este pedido
            </Typography>
            <Typography id="modal-description">
              El pedido se encuentra actualmente <strong>{estadoPedido.toUpperCase()}</strong>. <br/>
              Una vez que un pedido ya ha sido {estadoPedido}, no puede realizar esta accion sobre su compra. 
            </Typography>
          </Box>
        ) : (
          <Typography id="modal-description">
            Estás seguro que querés <strong>cancelar tu compra</strong>? <br/>Esta acción es irreversible.
          </Typography>
        )}
      </DialogContent>
      
      <DialogActions>
        <Button 
          onClick={onClose} 
          color="primary"
          variant="outlined"
        >
          Salir
        </Button>
        <Button 
          onClick={onConfirmCancel}
          color="error"
          variant="contained"
          disabled={isCancelDisabled} 
          sx={{ 
            ...(isCancelDisabled && {
              backgroundColor: 'grey.400', 
              '&:hover': { backgroundColor: 'grey.500' } 
            })
          }}
        >
          Cancelar Pedido
        </Button>
      </DialogActions>
    </Dialog>
  );
};

