import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { NotificacionesProvider } from "./components/notificacion/context/Context";
import { AuthProvider } from "./context/AuthContext";
import { CarritoProvider } from "./context/CartContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <CarritoProvider>
        <NotificacionesProvider>
          <App />
        </NotificacionesProvider>
      </CarritoProvider>
    </AuthProvider>
  </React.StrictMode>
);
