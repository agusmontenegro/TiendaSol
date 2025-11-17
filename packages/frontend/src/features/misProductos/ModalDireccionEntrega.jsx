import React from 'react';
import { 
    Dialog, 
    DialogTitle, 
    DialogContent, 
    DialogActions, 
    Button, 
    Typography, 
    List, 
    ListItem, 
    ListItemText, 
    Box,
    Divider
} from '@mui/material';

const ModalDireccionEntrega = ({ open, onClose, direccion, pedidoId }) => {
    if (!direccion) return null;

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
            <DialogTitle>
                Dirección de Entrega (Pedido #{pedidoId.substring(0, 8)})
            </DialogTitle>
            
            <DialogContent dividers>
                <List disablePadding>
                    <ListItem>
                        <ListItemText 
                            primary={`${direccion.calle} ${direccion.altura}`}
                            secondary="Calle y Altura"
                        />
                    </ListItem>
                    <Divider component="li" />
                    <ListItem>
                        <ListItemText 
                            primary={`${direccion.piso ? 'Piso ' + direccion.piso + (direccion.departamento ? ', Dpto ' + direccion.departamento : '') : 'N/A'}`}
                            secondary="Piso / Departamento"
                        />
                    </ListItem>
                    <Divider component="li" />
                    <ListItem>
                        <ListItemText 
                            primary={`${direccion.ciudad}, ${direccion.provincia}`}
                            secondary="Ciudad y Provincia"
                        />
                    </ListItem>
                    <Divider component="li" />
                    <ListItem>
                        <ListItemText 
                            primary={`${direccion.pais} (C.P. ${direccion.codigoPostal})`}
                            secondary="País y Código Postal"
                        />
                    </ListItem>
                </List>
                
                {(direccion.lat || direccion.lon) && (
                    <Box sx={{ mt: 2, p: 1 }}>
                         <Typography variant="caption" color="text.secondary">
                            Coordenadas GPS: {direccion.lat}, {direccion.lon}
                        </Typography>
                    </Box>
                )}
            </DialogContent>
            
            <DialogActions>
                <Button onClick={onClose} variant="contained" color="primary">
                    Cerrar
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ModalDireccionEntrega;