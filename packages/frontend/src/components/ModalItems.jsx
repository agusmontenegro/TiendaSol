import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  Divider,
  Typography,
  Box,
  Button
} from '@mui/material';

export default function ModalItems({ open, handleClose, pedido }) {
  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Lista de Items del pedido: {pedido.id}</DialogTitle>

      <DialogContent dividers>
        <List>
          {pedido.items.map((item, index) => (
            <div key={item.producto.id}>
              <ListItem
                secondaryAction={
                  <Typography fontWeight="bold" variant="body2">
                    Cantidad: {item.cantidad}
                  </Typography>
                }
              >
                <ListItemText
                  primary={item.producto.titulo}
                  secondary={`$${item.precioUnitario.toFixed(2)}`}
                />
              </ListItem>
              {index < pedido.items.length - 1 && <Divider />}
            </div>
          ))}
        </List>

        {/* Divisor y total al final */}
        <Divider sx={{ my: 2, borderBottomWidth: 2 }} />

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: 1,
          }}
        >
          <Typography variant="h6">Total:</Typography>
          <Typography variant="h6" fontWeight="bold">
            ${pedido.total.toFixed(2)}
          </Typography>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
