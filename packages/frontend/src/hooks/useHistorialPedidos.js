import { useState, useEffect } from 'react';
import {obtenerHistorialDePedidos} from "../service/pedidos";

export const useHistorialDePedidos = (token) => {
  const [historial, setHistorial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarHistorial = async () => {
      if (!token) {
        setLoading(false);
        return; 
      }
      
      setLoading(true);
      setError(null);
      
      try {
        const data = await obtenerHistorialDePedidos(token);
        setHistorial(data);
        
      } catch (err) {
        setError("No se pudo cargar el historial de pedidos.");
        setHistorial(null);
      } finally {
        setLoading(false);
      }
    };

    cargarHistorial();    
  }, []);

  return { historial, loading, error };
};