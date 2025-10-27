import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const obtenerProductos = async (filtros) => {
  try {
    console.log(filtros);
    const params = new URLSearchParams();
    Object.keys(filtros).forEach((key) => {
      const value = filtros[key];
      if (!value || value.length === 0) return;
      params.append(key, value);
    });
    console.log(params.toString());

    const response = await axios.get(
      `${BACKEND_URL}/productos?${params.toString()}`
    );
    return response.data;
  } catch (error) {
    console.error("Error al obtener los productos: ", error);
    throw error;
  }
};

export const obtenerProductoPorId = async (id) => {
  try {
    const response = await axios.get(`${BACKEND_URL}/productos/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener el producto con id: ${id}:`, error);
    throw error;
  }
};
