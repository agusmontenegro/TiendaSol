import React, { useState, useMemo } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  TableContainer, 
  Table, 
  TableHead, 
  TableRow, 
  TableCell, 
  TableBody, 
  Button,
  Chip
} from '@mui/material';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';

import { useAuth } from '../../context/AuthContext';

import { actualizarEstadoPedido } from '../../service/pedidos'; 
import ModalActualizarEstadoPedido from './ModalActualizarEstado';
import { useVentasVendedor } from '../../hooks/useVentasVendedor';


const currencyMap = {
    "dolar_usa" : "USD",
    "peso_arg" : "$",
    "real" : "BRL"
}


const ESTADOS_DISPONIBLES = [
    'EN_PREPARACION',
    'EN_ENVIO',
    'ENTREGADO',
];

export default function MisVentasActivas() {
  const { user, token } = useAuth();
  
  const { 
    data: pedidos, // El hook ya devuelve el array de pedidos
    loading: isLoading, 
    error: isError,
    refetch 
  } = useVentasVendedor(token); 

  const [modalOpen, setModalOpen] = useState(false);
  const [pedidoAActualizar, setPedidoAActualizar] = useState(null);
  
  const totalVentas = pedidos?.length || 0;

  const handleOpenModal = (pedido) => {
    setPedidoAActualizar(pedido);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setPedidoAActualizar(null);
    setModalOpen(false);
  };

  const handleActualizarEstado = async (pedidoId, nuevoEstado) => {
    try {
      await actualizarEstadoPedido(token, nuevoEstado, "El vendedor avanza con tu pedido", pedidoId);
      
      refetch(); 
      
    } catch (error) {
      console.error("Fallo la actualización del estado:", error);
    } finally {
        handleCloseModal();
    }
  };

    const getCurrency = (moneda) =>{
    return currencyMap[moneda];
  }
  
  if (isLoading) {
    return (
        <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6">Cargando ventas...</Typography>
        </Box>
    );
  }

  if (isError) {
    return (
        <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" color="error">Error al cargar las ventas.</Typography>
        </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        <LocalAtmIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
        Mis Ventas Activas ({totalVentas})
      </Typography>

      {totalVentas === 0 ? (
        <Typography variant="body1" color="text.secondary">
          Aún no tienes ventas registradas.
        </Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table aria-label="tabla de ventas">
            <TableHead>
              <TableRow>
                <TableCell>ID Pedido</TableCell>
                <TableCell>Comprador</TableCell>
                <TableCell>Fecha</TableCell>
                <TableCell>Total</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pedidos.map((pedido) => (
                <TableRow key={pedido._id}>
                  <TableCell>{pedido._id.substring(0, 8)}...</TableCell>
                  <TableCell>{pedido.comprador.nombre} {pedido.comprador.apellido}</TableCell>
                  <TableCell>{new Date(pedido.fechaDeCreacion).toLocaleDateString()}</TableCell>
                  <TableCell>{getCurrency(pedido.moneda)} {pedido.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <Chip 
                      label={pedido.estado.replace('_', ' ')} 
                      color={
                        pedido.estado === 'ENTREGADO' ? 'success' : 
                        pedido.estado === 'CANCELADO' || pedido.estado === 'CANCELADO_VENDEDOR' ? 'error' : 
                        'default'
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="contained" 
                      size="small"
                      startIcon={<RotateLeftIcon />}
                      onClick={() => handleOpenModal(pedido)}
                    >
                      Actualizar Estado
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {pedidoAActualizar && (
        <ModalActualizarEstadoPedido
          open={modalOpen}
          onClose={handleCloseModal}
          pedido={pedidoAActualizar}
          onConfirm={handleActualizarEstado}
          estadosDisponibles={ESTADOS_DISPONIBLES}
        />
      )}
    </Box>
  );
}