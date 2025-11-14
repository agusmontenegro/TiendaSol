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

export const crearProducto = async (dataProduct, token) => {
  console.log(dataProduct)
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    };

    const response = await axios.post(
      `${BACKEND_URL}/productos`, 
      dataProduct, 
      config
    );
    console.log(response.data)
    return response.data; 

  } catch(error) {
    console.error("Error al querer crear el producto:", error.response?.data || error.message);
    throw error;
  }
};

export const actualizarProducto = async (dataProduct, token, productoId) => {
  try {
    const config = {
      headers: {
        Authorization: `Bearer ${token}`, 
      },
    };

    const response = await axios.put(
      `${BACKEND_URL}/productos/${productoId}`, 
      dataProduct, 
      config
    );
    
    return response.data;
  } catch (error) {
    console.error(`Error al actualizar el producto con id: ${productoId}:`, error.response?.data || error.message);
    throw error;
  }
};