import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Typography,
  Box,
  Button
} from '@mui/material';

const API_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

export default function ModalItems({ open, handleClose, pedido }) {
  if (!pedido || !pedido.items) return null;

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Lista de Items del pedido: {pedido._id.substring(0, 8)}</DialogTitle>

      <DialogContent dividers>
        <List disablePadding>
          {pedido.items.map((item, index) => (
            <React.Fragment key={item.producto?._id}>
              <ListItem
                alignItems="flex-start"
                sx={{
                  py: 1.5,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, pr: 2 }}>
                  <ListItemAvatar sx={{ minWidth: 60, mr: 1.5 }}>
                    <Avatar
                      variant="rounded"
                      src={item.producto?.fotos?.[0] ? `${API_URL}/${item.producto.fotos[0]}` : undefined}
                      alt={item.producto?.titulo}
                      sx={{ width: 50, height: 50 }}
                    />
                  </ListItemAvatar>

                  <Box sx={{ flexGrow: 1, textAlign: 'left' }}>
                    <Typography variant="body1" fontWeight="bold">
                      {item.producto?.titulo}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.producto?.descripcion ? item.producto.descripcion.substring(0, 70) + '...' : ''}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ textAlign: 'right', minWidth: 120 }}>
                  <Typography fontWeight="bold" variant="body2">
                    {item.cantidad} x ${item.precioUnitario.toFixed(2)}
                  </Typography>
                  <Typography fontWeight="bold" variant="subtitle1" sx={{ mt: 0.5 }}>
                    Total: ${(item.cantidad * item.precioUnitario).toFixed(2)}
                  </Typography>
                </Box>
              </ListItem>
              {index < pedido.items.length - 1 && <Divider component="li" />}
            </React.Fragment>
          ))}
        </List>

        <Divider sx={{ my: 2, borderBottomWidth: 2 }} />

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: 1,
            py: 1,
            backgroundColor: 'action.hover',
            borderRadius: 1
          }}
        >
          <Typography variant="h6">Total del Pedido:</Typography>
          <Typography variant="h6" fontWeight="bold">
            ${pedido.total.toFixed(2)}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} color="primary" variant="contained">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
