import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { NotificacionesProvider } from './components/notificacion/context/Context';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <NotificacionesProvider>
      <App />
    </NotificacionesProvider>
  </React.StrictMode>
);
