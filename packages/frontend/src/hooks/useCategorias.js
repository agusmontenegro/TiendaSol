import { useEffect, useState } from "react";
import { obtenerCategorias } from "../service/categorias";

export const useCategorias = () => {
  const [state, setState] = useState({
    data: [],
    loading: true,
    error: false,
  });

  useEffect(() => {
    const fetch = async () => {
      setState((s) => ({ ...s, loading: true, error: false }));
      try {
        const data = await obtenerCategorias();
        setState({ data, loading: false, error: false });
      } catch {
        setState((s) => ({ ...s, loading: false, error: true }));
      }
    };
    fetch();
  }, []);

  return state;
};
