import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material";

import Layout from "./features/layout/Layout";
import Home from "./features/home/Home";
import Catalogo from "./features/catalogo/Catalogo";
import Producto from "./features/producto/Producto";
import Perfil from "./features/perfil/Perfil";
import Carrito from "./features/carrito/Carrito";
import Notificaciones from "./features/notificacion/Notificaciones";
import Login from "./features/login/Login";
import Register from "./features/register/Register";
import Nosotros from "./features/nosotros/Nosotros";

import { NotificacionesProvider } from "./components/notificacion/context/Context";
import { ProtectedRoute } from "./components/routes/ProtectedRoute";

import HistorialPedidos from "./components/HistorialPedidos";
import PanelVendedor from "./features/misProductos/panelVendedor";

const theme = createTheme({
  palette: {
    primary: {
      main: "#005472",
    },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Layout general */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="producto/:id" element={<Producto />} />
            <Route path="catalogo" element={<Catalogo />} />
            <Route path="catalogo/:vendedorId" element={<Catalogo />} />
            <Route path="carrito" element={<Carrito />} />
            <Route path="notificaciones" element={<Notificaciones />} />
            <Route path="nosotros" element={<Nosotros />} />

            {/* Rutas protegidas */}
            <Route element={<ProtectedRoute />}>
              <Route path="perfil" element={<Perfil />} />

              <Route element={<ProtectedRoute rolesAllowed={["vendedor"]} />}>
                <Route path="mis-productos" element={<PanelVendedor />} />
              </Route>

              <Route element={<ProtectedRoute rolesAllowed={["comprador"]} />}>
                <Route path="mis-pedidos" element={<HistorialPedidos />} />
              </Route>
            </Route>
          </Route>

          {/* Admin */}
          <Route element={<ProtectedRoute rolesAllowed={["admin"]} />}>
            <Route path="/dashboard" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}


