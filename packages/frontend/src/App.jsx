import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { createTheme, ThemeProvider } from "@mui/material"
import Layout from "./features/layout/Layout";
import Home from "./features/home/Home";
import Catalogo from "./features/catalogo/Catalogo";
import Producto from "./features/producto/Producto";
import Carrito from "./features/carrito/Carrito";
import Notificaciones from "./features/notificacion/Notificaciones";
import Login from "./features/login/Login";

const theme = createTheme({
  palette: {
    primary: {
      main: "#005472"
    }
  }
})

export default function App() {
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
            <Route index element={<Login />} />
            {/* <Route index element={<Home />} /> */}
            <Route path="/producto/:id" element={<Producto />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/notificaciones" element={<Notificaciones />} />
            <Route path="/login" element={<Login />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
