import { useEffect, useState } from "react";
import { obtenerProductos } from "../service/productos";

export const useProductos = ({ filtros, ordenamiento, vendedorId }) => {
  const [state, setState] = useState({
    data: [],
    loading: true,
    error: false,
  });

  useEffect(() => {
    const fetch = async () => {
      setState((s) => ({ ...s, loading: true, error: false }));
      try {
        const data = await obtenerProductos({
          ...filtros,
          vendedorId,
          orden: ordenamiento,
        });
        setState({ data, loading: false, error: false });
      } catch {
        setState((s) => ({ ...s, loading: false, error: true }));
      }
    };
    fetch();
  }, [filtros, ordenamiento, vendedorId]);

  return state;
};
