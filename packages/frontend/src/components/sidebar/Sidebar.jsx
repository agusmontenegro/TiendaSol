import React from "react";
import { Link } from "react-router";
import "./Sidebar.css";
import CloseIcon from "@mui/icons-material/Close";

export default function Sidebar({ setShowSidebar }) {
  return (
    <aside className="sidebar-container">
      <CloseIcon
        onClick={() => setShowSidebar(false)}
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
        </ul>
      </nav>
    </aside>
  );
}
