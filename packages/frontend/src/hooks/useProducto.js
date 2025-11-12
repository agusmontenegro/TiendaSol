import { useEffect, useState } from "react";
import { obtenerProductoPorId } from "../service/productos";

export const useProducto = (id) => {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: false,
  });

  useEffect(() => {
    const fetch = async () => {
      setState((s) => ({ ...s, loading: true, error: false }));
      try {
        const data = await obtenerProductoPorId(id);
        setState({ data, loading: false, error: false });
      } catch {
        setState((s) => ({ ...s, loading: false, error: true }));
      }
    };
    fetch();
  }, []);

  return state;
};
