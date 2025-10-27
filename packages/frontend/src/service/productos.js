import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const generarParams = ({ categorias, ...restoFiltros }) => {
  const params = new URLSearchParams();
  if (categorias.length > 0 && categorias)
    categorias.forEach((cat) => params.append("categorias", cat));

  Object.keys(restoFiltros).forEach((key) => {
    const value = restoFiltros[key];
    if (!value || value.length === 0) return;
    params.append(key, value);
  });

  return params.toString();
};

export const obtenerProductos = async (filtros) => {
  try {
    const response = await axios.get(
      `${BACKEND_URL}/productos?${generarParams(filtros)}`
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
