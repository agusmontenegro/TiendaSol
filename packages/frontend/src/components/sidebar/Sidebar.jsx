import React from "react";
import { Link } from "react-router";
import "./Sidebar.css";
import CloseIcon from "@mui/icons-material/Close";
import { useAuth } from "../../context/AuthContext";
import { Typography } from "@mui/material";

export default function Sidebar({ setShowSidebar }) {
  const { user, loadingAuth, logout } = useAuth();
  console.log(user)
  return (
    <aside className="sidebar-container">
      <CloseIcon
        onClick={() => setShowSidebar(false)}
        sx={{ cursor: "pointer" }}
        fontSize="large"></CloseIcon>
      <nav>
        <ul className="links-list">
          <li>
            <Link
              className="link-no-style"
              to={"/"}
              onClick={() => setShowSidebar(false)}>
              Inicio
            </Link>
          </li>
          <li>
            <Link
              className="link-no-style"
              to={"/catalogo"}
              onClick={() => setShowSidebar(false)}>
              Catalogo
            </Link>
          </li>
          <li>
            <Link
              className="link-no-style"
              to={"/carrito"}
              onClick={() => setShowSidebar(false)}>
              Carrito
            </Link>
          </li>
          <li>
            <Link
              className="link-no-style"
              to={"/nosotros"}
              onClick={() => setShowSidebar(false)}>
              Sobre nosotros
            </Link>
          </li>
              {user !== null && user.tipo === "comprador" && !loadingAuth && (
          <li>
            <Link
              className="link-no-style"
              to={"/mis-pedidos"}
              onClick={() => setShowSidebar(false)}>
              Mis pedidos
            </Link>
          </li>
          )}
              {user !== null && user.tipo === "vendedor" && !loadingAuth && (
          <li>
            <Link
              className="link-no-style"
              to={"/mis-productos"}
              onClick={() => setShowSidebar(false)}>
              Mis productos
            </Link>
          </li>
          )}
            {!user && !loadingAuth && (
            <li>
              <Link
                className="link-no-style"
                to={"/login"}
                onClick={() => setShowSidebar(false)}>
                Iniciar Sesion
              </Link>
            </li>
          )}
          {user !== null && !loadingAuth && (
            <li>
              <Typography
                className="link-no-style"
                variant="link"
                component={"button"}
                onClick={() => logout()}>
                Cerrar Sesion
              </Typography>
            </li>
          )}
        </ul>
      </nav>
    </aside>
  );
}
