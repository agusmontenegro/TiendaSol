import React, { createContext, useContext, useReducer, useEffect } from "react";

const CarritoVacio = {
  items: [],
};

const loadInitialState = () => {
  try {
    const carritoLS = localStorage.getItem("cart");
    if (!carritoLS) return CarritoVacio;

    const carritoJSON = JSON.parse(carritoLS);
    if (!carritoJSON || !Array.isArray(carritoJSON.items)) return CarritoVacio;

    return carritoJSON;
  } catch (e) {
    console.error("Error al cargar el carrito desde localStorage", e);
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

    default:
      return state;
  }
};

// eslint-disable-next-line react/prop-types
export const CarritoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(carritoReducer, initialState);

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(state));
  }, [state]);

  const value = { state, dispatch };

  return <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>;
};

export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context)
    throw new Error("useCart debe ser usado dentro de un CartProvider");
  return context;
};
