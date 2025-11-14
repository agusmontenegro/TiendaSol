import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const crearPedido = async ({ compradorId, items, direccionEntrega, moneda }) => {
    try {
        const token = localStorage.getItem("token");

        const response = await axios.post(
            `${BACKEND_URL}/pedidos`,
            {
                compradorId,
                items,
                direccionEntrega,
                moneda,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error("Error al crear el pedido:", error);
        throw error;
    }
};
