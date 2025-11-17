import { patch } from "@mui/material";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const obtenerHistorialDePedidos = async (token) => {
  try {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`, 
            'Content-Type': 'application/json', 
        }
    }
    const response = await axios.get(
      `${BACKEND_URL}/usuarios/historialPedidos`, 
      config 
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const obtenerHistorialDePedidosVendedor = async (token) => {
  try {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`, 
            'Content-Type': 'application/json', 
        }
    }
    const response = await axios.get(
      `${BACKEND_URL}/usuarios/historialPedidosVendedor`, 
      config 
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const actualizarEstadoPedido = async (token, nuevoEstado, motivo, pedidoId) => {
  try{
    const body = {
      estado: nuevoEstado,
      motivo: motivo,
    };
    const config = {
      headers: {
          Authorization: `Bearer ${token}`, 
          'Content-Type': 'application/json', 
      }
    }
    const response = await axios.patch(
      `${BACKEND_URL}/pedidos/${pedidoId}`,
      body,
      config
    )
    return response.status
  }catch(error){
    throw error
  }
}

export const crearPedido = async ({ compradorId, items, direccionEntrega, moneda }) => {
    try {
        const token = localStorage.getItem("token");

        const response = await axios.post(
            `${BACKEND_URL}/pedidos`,
            {
                compradorId,
                items,
                direccionEntrega,
                moneda,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        alert("Error al crear el pedido: " + error);
        throw error;
    }
};
