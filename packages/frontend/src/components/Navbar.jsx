import React, {  useState } from 'react'
import Sidebar from "./Sidebar"
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DensityMediumIcon from '@mui/icons-material/DensityMedium';
import { Link } from 'react-router';


import "./Navbar.css"

export default function Navbar() {
    const [showSidebar, setShowSidebar] = useState(false);
    return (
    <>
        <header>
            <DensityMediumIcon
                onClick={()=> setShowSidebar(true)}
                fontSize='large'
            ></DensityMediumIcon>
            <Link to={"/"} className='link-no-style'><h1 className='logo-text'>Tienda Sol</h1></Link>
            <div>
                <Link className='link-no-style' to={"/notificaciones"}>
                    <div className='notification-icon'>
                        <NotificationsIcon fontSize='large'></NotificationsIcon>   
                        <span className="tooltip">Ver notificaciones</span>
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