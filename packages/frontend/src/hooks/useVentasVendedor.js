import React, { useState, useEffect } from 'react';
import { obtenerHistorialDePedidosVendedor } from '../service/pedidos'; // Asegúrate de la ruta correcta

export const useVentasVendedor = (token) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [trigger, setTrigger] = useState(0);

    const refetch = () => setTrigger(prev => prev + 1);

    useEffect(() => {
        if (!token) {
            setLoading(false);
            return;
        }

        const fetchVentas = async () => {
            setLoading(true);
            setError(null);
            try {
                const result = await obtenerHistorialDePedidosVendedor(token);
                setData(result);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchVentas();
    }, [token, trigger]);

    return { data, loading, error, refetch };
};