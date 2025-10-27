import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const obtenerCategorias = async () => {
  try {
    const response = await axios.get(`${BACKEND_URL}/categorias`);
    return response.data;
  } catch (error) {
    console.error("Error al obtener las categorias: ", error);
    throw error;
  }
};

export const obtenerCategoriaPorId = async (id) => {
  try {
    const response = await axios.get(`${BACKEND_URL}/categorias/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error al obtener la categoria con id: ${id}:`, error);
    throw error;
  }
};
