import React, { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { createTheme, ThemeProvider } from "@mui/material"
import Layout from "./features/layout/Layout";
import Home from "./features/home/Home";
import Catalogo from "./features/catalogo/Catalogo";
import Producto from "./features/producto/Producto";
import Perfil from "./features/perfil/Perfil";

const theme = createTheme({
  palette: {
    primary: {
      main: "#005472"
    }
  }
})

export default function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/categorias")
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((error) => console.error("Error cargando mensaje.", error));
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />} >
            <Route index element={<Home />} />
            <Route
              path="/producto/:id"
              element={
                <Producto />
              }
            />
            <Route
              path="/catalogo"
              element={
                <Catalogo />} />
            <Route
              path="/perfil/:usuarioId"
              element={<Perfil></Perfil>}
            ></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
