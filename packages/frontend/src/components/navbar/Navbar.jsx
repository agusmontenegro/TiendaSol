import { useState } from "react";
import Sidebar from "../sidebar/Sidebar";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DensityMediumIcon from "@mui/icons-material/DensityMedium";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link } from "react-router-dom";
import { useNotificaciones } from "../../components/notificacion/context/Context";
import Badge from "@mui/material/Badge";
import { useNavigate } from "react-router-dom";
import { useCarrito } from "../../context/CartContext";


import "./Navbar.css";

export default function Navbar() {
  const [showSidebar, setShowSidebar] = useState(false);

  const { noLeidas } = useNotificaciones();
  const navigate = useNavigate();

  const { state } = useCarrito();
  const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);

  const handleClickNotificaciones = () => {
    navigate("/notificaciones");
  };

  return (
    <>
      <header>
        <DensityMediumIcon
          onClick={() => setShowSidebar(true)}
          sx={{ cursor: "pointer" }}
          fontSize="large"></DensityMediumIcon>
        <Link to={"/"} className="link-no-style">
          <h1 className="logo-text">Tienda Sol</h1>
        </Link>
        <div>
          <div className="link-no-style notification-icon" onClick={handleClickNotificaciones}>
            <Badge badgeContent={noLeidas} color="primary" overlap="circular">
              <NotificationsIcon fontSize="large" />
            </Badge>
            <span className="tooltip">Ver notificaciones</span>
          </div>

          <Link className="link-no-style" to={"/carrito"}>
            <div className="profile-icon">
              <Badge badgeContent={totalItems} color="primary" overlap="circular">
                <ShoppingCartIcon fontSize="large" />
              </Badge>
              <span className="tooltip">Ir al carrito</span>
            </div>
          </Link>

          <Link className="link-no-style" to={"/perfil/1"}>
            <div className="profile-icon">
              <AccountCircleIcon fontSize="large"></AccountCircleIcon>
              <span className="tooltip">Ir al perfil</span>
            </div>
          </Link>
        </div>
      </header>

      {showSidebar && <Sidebar setShowSidebar={setShowSidebar}></Sidebar>}
    </>
  );
}
