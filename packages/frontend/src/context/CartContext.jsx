import React, { createContext, useContext, useReducer, useEffect, useState } from "react";

const CarritoVacio = {
  items: [],
  stockPorProducto: {}
};

const loadInitialState = () => {
  try {
    const carritoLS = localStorage.getItem("carrito");
    if (!carritoLS) return CarritoVacio;

    const carritoJSON = JSON.parse(carritoLS);
    if (!carritoJSON || !Array.isArray(carritoJSON.items)) return CarritoVacio;

    return carritoJSON;
  } catch (e) {
    console.error("Error al cargar el carrito desde localStorage", e);
    return CarritoVacio;
  }
};

const initialState = loadInitialState();
const CarritoContext = createContext(null);

// el reducer maneja la logica de modificar el context
const carritoReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const { item, quantity } = action.payload;
      const existingItemIndex = state.items.findIndex(
        (i) => i._id === item._id
      );

      let newItems;
      if (existingItemIndex > -1) {
        newItems = state.items.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + quantity } : i
        );
      } else {
        newItems = [...state.items, { ...item, quantity }];
      }

      return { ...state, items: newItems };
    }

    case "REMOVE_ITEM": {
      const itemIdToRemove = action.payload;
      const newItems = state.items.filter((i) => i._id !== itemIdToRemove);
      return { ...state, items: newItems };
    }

    case "UPDATE_QUANTITY": {
      const { itemId, newQuantity } = action.payload;
      const newItems = state.items.map((i) =>
        i._id === itemId ? { ...i, quantity: newQuantity } : i
      );
      return { ...state, items: newItems };
    }

    case "CLEAR_CART": {
      return { items: [] };
    }

    case "SET_STOCK": {
      const { productoId, stock } = action.payload;
      return {
        ...state,
        stockPorProducto: {
          ...state.stockPorProducto,
          [productoId]: stock,
        },
      };
    }


    default:
      return state;
  }
};

export const CarritoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(carritoReducer, initialState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(state));
  }, [state]);

  const agregarProducto = (item, quantity = 1) => {
    setLoading(true);

    setTimeout(() => {
      const normalizado = {
        ...item,
        nombre: item.nombre || item.titulo || 'Producto sin nombre'
      };

      dispatch({
        type: "SET_STOCK",
        payload: { productoId: item._id, stock: item.stock }
      });


      dispatch({
        type: "ADD_ITEM",
        payload: {
          item: normalizado,
          quantity,
        }
      });
      setLoading(false);
    }, 1000);
  };

  const eliminarProducto = (itemId) => {
    setLoading(true);
    setTimeout(() => {
      dispatch({ type: "REMOVE_ITEM", payload: itemId });
      setLoading(false);
    }, 1000);
  };

  const actualizarCantidad = (itemId, newQuantity) => {
    setLoading(true);
    setTimeout(() => {
      dispatch({ type: "UPDATE_QUANTITY", payload: { itemId, newQuantity } });
      setLoading(false);
    }, 1000);
  };

  const vaciarCarrito = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const value = {
    state,
    dispatch,
    agregarProducto,
    eliminarProducto,
    actualizarCantidad,
    vaciarCarrito,
    loading
  };


  return <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>;
};

export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context)
    throw new Error("useCart debe ser usado dentro de un CartProvider");
  return context;
};
