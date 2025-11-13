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
    console.log("estoy por pedir el historial")
    const response = await axios.get(
      `${BACKEND_URL}/usuarios/historialPedidos`, 
      config 
    );
    console.log("me llegooo")
    return response.data;
  } catch (error) {
    console.error("Error al obtener las categorias: ", error);
    throw error;
  }
};
