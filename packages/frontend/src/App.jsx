import React from "react";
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
          <Route path="/" element={<Layout />}>
            <Route element={<Login />} />
            {/* <Route index element={<Home />} /> */}
            <Route path="/producto/:id" element={<Producto />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/catalogo/:vendedorId" element={<Catalogo />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/notificaciones" element={<Notificaciones />} />
            <Route path="/login" element={<Login />} />
            <Route index element={<Home />} />
            <Route path="/perfil/:usuarioId" element={<Perfil></Perfil>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
