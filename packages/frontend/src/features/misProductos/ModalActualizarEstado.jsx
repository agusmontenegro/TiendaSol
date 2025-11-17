import React, { useState, useEffect, useMemo } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Select, MenuItem, FormControl, InputLabel, Typography, Box, Alert } from '@mui/material';

const ESTADO_PEDIDO_KEYS = {
  PENDIENTE: 'pendiente',
  CONFIRMADO: 'confirmado',
  EN_PREPARACION: 'en_preparacion',
  ENVIADO: 'enviado',
  ENTREGADO: 'entregado',
  CANCELADO: 'cancelado'
};

const TRANSICIONES_VALIDAS = {
  [ESTADO_PEDIDO_KEYS.PENDIENTE]: [ESTADO_PEDIDO_KEYS.CONFIRMADO],
  [ESTADO_PEDIDO_KEYS.CONFIRMADO]: [ESTADO_PEDIDO_KEYS.EN_PREPARACION],
  [ESTADO_PEDIDO_KEYS.EN_PREPARACION]: [ESTADO_PEDIDO_KEYS.ENVIADO],
  [ESTADO_PEDIDO_KEYS.ENVIADO]: [ESTADO_PEDIDO_KEYS.ENTREGADO],
  [ESTADO_PEDIDO_KEYS.ENTREGADO]: [],
  [ESTADO_PEDIDO_KEYS.CANCELADO]: []
};

const ESTADOS_LEGIBLES = {
  pendiente: 'Pendiente',
  confirmado: 'Confirmado',
  en_preparacion: 'En Preparación',
  enviado: 'Enviado',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
};


const ModalActualizarEstadoPedido = ({ open, onClose, pedido, onConfirm }) => {
  const initialEstado = pedido ? pedido.estado.toLowerCase() : '';
  const [nuevoEstado, setNuevoEstado] = useState(initialEstado);

  useEffect(() => {
    if (pedido) {
      setNuevoEstado(pedido.estado.toLowerCase());
    }
  }, [pedido]);

  const estadosPermitidos = useMemo(() => {
    const estadoActual = pedido?.estado.toLowerCase();
    if (estadoActual === ESTADO_PEDIDO_KEYS.CANCELADO) {
      return [];
    }
    return TRANSICIONES_VALIDAS[estadoActual] || [];
  }, [pedido]);

  const isFinalState = pedido?.estado.toLowerCase() === ESTADO_PEDIDO_KEYS.ENTREGADO ||
    pedido?.estado.toLowerCase() === ESTADO_PEDIDO_KEYS.CANCELADO;

  const handleConfirm = () => {
    onConfirm(pedido._id, nuevoEstado);
    onClose();
  };

  if (!pedido) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Actualizar Estado del Pedido #{pedido._id.substring(0, 8)}</DialogTitle>

      <DialogContent>
        <Typography variant="body1" gutterBottom>
          Estado actual: <strong>{ESTADOS_LEGIBLES[pedido.estado.toLowerCase()]}</strong>
        </Typography>

        {isFinalState ? (
          <Alert severity="warning" sx={{ mt: 2 }}>
            Este pedido está {ESTADOS_LEGIBLES[pedido.estado.toLowerCase()]} y no se permiten más cambios operativos.
          </Alert>
        ) : (
          <FormControl fullWidth margin="normal" disabled={isFinalState}>
            <InputLabel id="estado-select-label">Seleccionar Próximo Estado</InputLabel>
            <Select
              labelId="estado-select-label"
              id="estado-select"
              value={nuevoEstado}
              label="Seleccionar Próximo Estado"
              onChange={(e) => setNuevoEstado(e.target.value)}
            >
              {estadosPermitidos.map((estado) => (
                <MenuItem key={estado} value={estado}>
                  {ESTADOS_LEGIBLES[estado]}
                </MenuItem>
              ))}
            </Select>
            {estadosPermitidos.length === 0 && !isFinalState && (
              <Typography color="error" variant="caption" sx={{ mt: 1 }}>
                No hay transiciones válidas desde el estado actual.
              </Typography>
            )}
          </FormControl>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button
          onClick={handleConfirm}
          color="primary"
          variant="contained"
          disabled={nuevoEstado === pedido.estado.toLowerCase() || isFinalState}
        >
          Confirmar Actualización
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ModalActualizarEstadoPedido;