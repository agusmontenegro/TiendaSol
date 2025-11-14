import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  List,
  ListItem,
  ListItemText, // Aún útil para la estructura de texto, pero sin auto-alineación central
  ListItemAvatar,
  Divider,
  Typography,
  Box,
  Button
} from '@mui/material';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000"; 
const URL_BASE_ESTATICA = `${BACKEND_URL}/static/`;

const getPhotoUrl = (photosArray) => {
    if (photosArray && photosArray.length > 0) {
        const rutaRelativa = photosArray[0].replace('public/', '');
        return `${URL_BASE_ESTATICA}${rutaRelativa}`;
    }
    return 'https://via.placeholder.com/50'; 
};

export default function ModalItems({ open, handleClose, pedido }) {
  if (!pedido || !pedido.items) return null;

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Lista de Items del pedido: {pedido._id.substring(0, 8)}</DialogTitle>

      <DialogContent dividers>
        <List disablePadding> {/* disablePadding para que los items llenen el ancho */}
          {pedido.items.map((item, index) => (
            <React.Fragment key={item.producto._id}>
              <ListItem
                alignItems="flex-start" // 🔑 Alinea el contenido al inicio (arriba)
                sx={{ 
                    py: 1.5,
                    display: 'flex', 
                    justifyContent: 'space-between', // Espacia Avatar/Texto del Precio/Cantidad
                }} 
              >
                {/* Contenedor Izquierdo: Foto, Título, Descripción */}
                <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, pr: 2 }}> {/* Añade padding a la derecha */}
                  <ListItemAvatar sx={{ minWidth: 60, mr: 1.5 }}> {/* Margen a la derecha del Avatar */}
                    <Avatar 
                      variant="rounded" 
                      src={getPhotoUrl(item.producto.fotos)} 
                      alt={item.producto.titulo}
                      sx={{ width: 50, height: 50 }} // Tamaño fijo para la foto
                    />
                  </ListItemAvatar>
                  
                  {/* Contenedor del Título y Descripción */}
                  <Box sx={{ flexGrow: 1, textAlign: 'left' }}> {/* 🔑 Alinear a la izquierda */}
                    <Typography variant="body1" fontWeight="bold">
                      {item.producto.titulo}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.producto.descripcion ? item.producto.descripcion.substring(0, 70) + '...' : ''} {/* Descripción un poco más larga */}
                    </Typography>
                  </Box>
                </Box>

                {/* Contenedor Derecho: Cantidad x Precio, y Total */}
                <Box sx={{ textAlign: 'right', minWidth: 120 }}> {/* minWidth para asegurar espacio */}
                  <Typography fontWeight="bold" variant="body2">
                      {item.cantidad} x ${item.precioUnitario.toFixed(2)}
                  </Typography>
                  <Typography fontWeight="bold" variant="subtitle1" sx={{ mt: 0.5 }}>
                      Total: ${ (item.cantidad * item.precioUnitario).toFixed(2) }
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
            py: 1, // Añadido padding vertical para el total
            backgroundColor: 'action.hover', // Fondo sutil para el total
            borderRadius: 1
          }}
        >
          <Typography variant="h6">Total del Pedido:</Typography>
          <Typography variant="h6" fontWeight="bold">
            ${pedido.total.toFixed(2)}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}> {/* Padding para los botones */}
        <Button onClick={handleClose} color="primary" variant="contained"> {/* Botón primario */}
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}