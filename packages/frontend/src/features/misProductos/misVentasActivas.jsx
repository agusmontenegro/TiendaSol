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
  Chip,
  Stack,
} from '@mui/material';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';
import VisibilityIcon from '@mui/icons-material/Visibility'; 
import LocationOnIcon from '@mui/icons-material/LocationOn'; 

import { useAuth } from '../../context/AuthContext';
import { actualizarEstadoPedido } from '../../service/pedidos'; 
import ModalActualizarEstadoPedido from './ModalActualizarEstado';
import ModalItems from '../../components/ModalItems';
import ModalDireccionEntrega from './ModalDireccionEntrega';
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
  const { token } = useAuth();
  
  const { 
    data: pedidosData, 
    loading: isLoading, 
    error: isError,
    refetch 
  } = useVentasVendedor(token); 

  const pedidos = pedidosData || [];
  
  const pedidosSorteados = useMemo(() => {
    if (!pedidos || pedidos.length === 0) return [];
    
    return [...pedidos].sort((a, b) => {
      const fechaA = new Date(a.fechaDeCreacion).getTime();
      const fechaB = new Date(b.fechaDeCreacion).getTime();

      return fechaB - fechaA;
    });
  }, [pedidos]);


  const [modalEstadoOpen, setModalEstadoOpen] = useState(false);
  const [pedidoAActualizar, setPedidoAActualizar] = useState(null);
  
  const [modalItemsOpen, setModalItemsOpen] = useState(false);
  const [pedidoItemsAVisualizar, setPedidoItemsAVisualizar] = useState(null);

  const [modalDireccionOpen, setModalDireccionOpen] = useState(false);
  const [pedidoDireccionAVisualizar, setPedidoDireccionAVisualizar] = useState(null);


  const totalVentas = pedidosSorteados.length || 0;

  const handleOpenEstadoModal = (pedido) => {
    setPedidoAActualizar(pedido);
    setModalEstadoOpen(true);
  };

  const handleCloseEstadoModal = () => {
    setPedidoAActualizar(null);
    setModalEstadoOpen(false);
  };

  const handleOpenItemsModal = (pedido) => {
    setPedidoItemsAVisualizar(pedido);
    setModalItemsOpen(true);
  };

  const handleCloseItemsModal = () => {
    setPedidoItemsAVisualizar(null);
    setModalItemsOpen(false);
  };
  
  const handleOpenDireccionModal = (pedido) => {
    setPedidoDireccionAVisualizar(pedido);
    setModalDireccionOpen(true);
  };

  const handleCloseDireccionModal = () => {
    setPedidoDireccionAVisualizar(null);
    setModalDireccionOpen(false);
  };

  const handleActualizarEstado = async (pedidoId, nuevoEstado) => {
    try {
      await actualizarEstadoPedido(token, nuevoEstado, "El vendedor avanza con tu pedido", pedidoId);
      
      refetch(); 
      
    } catch (error) {
      console.error("Fallo la actualización del estado:", error);
    } finally {
        handleCloseEstadoModal();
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
        Mis Ventas ({totalVentas})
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
                <TableCell>Detalle</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pedidosSorteados.map((pedido) => (
                <TableRow key={pedido._id}>
                  <TableCell>{pedido._id.substring(0, 8)}...</TableCell>
                  <TableCell>{pedido.comprador.nombre} {pedido.comprador.apellido}</TableCell>
                  <TableCell>{new Date(pedido.fechaDeCreacion).toLocaleDateString('es-AR')}</TableCell>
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
                     <Stack direction="row" spacing={1} justifyContent="flex-start">
                         <Button 
                            size="small"
                            startIcon={<VisibilityIcon />}
                            onClick={() => handleOpenItemsModal(pedido)}
                            color="primary"
                            variant="contained" 
                        >
                            Items
                        </Button>
                        <Button 
                            size="small"
                            startIcon={<LocationOnIcon />}
                            onClick={() => handleOpenDireccionModal(pedido)}
                            color="primary"
                            variant="contained" 
                        >
                            Dirección
                        </Button>
                     </Stack>
                  </TableCell>

                  <TableCell>
                    <Button 
                      variant="contained" 
                      size="small"
                      startIcon={<RotateLeftIcon />}
                      onClick={() => handleOpenEstadoModal(pedido)}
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
          open={modalEstadoOpen}
          onClose={handleCloseEstadoModal}
          pedido={pedidoAActualizar}
          onConfirm={handleActualizarEstado}
          estadosDisponibles={ESTADOS_DISPONIBLES}
        />
      )}

      {pedidoItemsAVisualizar && (
        <ModalItems
          open={modalItemsOpen}
          handleClose={handleCloseItemsModal}
          pedido={pedidoItemsAVisualizar}
        />
      )}

      {pedidoDireccionAVisualizar && (
        <ModalDireccionEntrega
          open={modalDireccionOpen}
          onClose={handleCloseDireccionModal}
          direccion={pedidoDireccionAVisualizar.direccionEntrega}
          pedidoId={pedidoDireccionAVisualizar._id}
        />
      )}
    </Box>
  );
}