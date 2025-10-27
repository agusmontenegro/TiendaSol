import React, { useState } from 'react'
import Sidebar from "../sidebar/Sidebar"
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DensityMediumIcon from '@mui/icons-material/DensityMedium';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link } from 'react-router-dom';
import { useNotificaciones } from '../../components/notificacion/context/Context';
import Badge from '@mui/material/Badge';
import { useNavigate } from 'react-router-dom';

import "./Navbar.css"

export default function Navbar() {
    const [showSidebar, setShowSidebar] = useState(false);

    const { contador, resetearContador } = useNotificaciones();
    const navigate = useNavigate();

    const handleClickNotificaciones = () => {
        resetearContador();
        navigate('/notificaciones');
    };

    return (
        <>
            <header>
                <DensityMediumIcon
                    onClick={() => setShowSidebar(true)}
                    fontSize='large'
                ></DensityMediumIcon>
                <Link to={"/"} className='link-no-style'><h1 className='logo-text'>Tienda Sol</h1></Link>
                <div>
                    <div className='link-no-style notification-icon'  onClick={handleClickNotificaciones}>
                        <Badge badgeContent={contador} color="error">
                            <NotificationsIcon fontSize="large" />
                            <span className="tooltip">Ver notificaciones</span>
                        </Badge>
                    </div>
                    <Link className='link-no-style' to={"/carrito"}>
                        <div className='profile-icon'>
                            <ShoppingCartIcon fontSize='large'></ShoppingCartIcon>
                            <span className="tooltip">Ir al carrito</span>
                        </div>
                    </Link>
                    <Link className='link-no-style' to={"/perfil/1"}>
                        <div className='profile-icon'>
                            <AccountCircleIcon fontSize='large'></AccountCircleIcon>
                            <span className="tooltip">Ir al perfil</span>
                        </div>
                    </Link>
                </div>
            </header>

            {showSidebar && <Sidebar setShowSidebar={setShowSidebar}></Sidebar>}
        </>
    )
}