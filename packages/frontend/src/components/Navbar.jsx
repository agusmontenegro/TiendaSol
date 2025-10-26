import React from 'react'
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DensityMediumIcon from '@mui/icons-material/DensityMedium';
import { Link } from 'react-router';

import "./Navbar.css"

export default function Navbar() {
    return (
        <header>
            <DensityMediumIcon
                fontSize='large'
            ></DensityMediumIcon>
            <Link to={"/"} className='link-no-style'><h1 className='logo-text'>Tienda Sol</h1></Link>
            <div>
                <Link className='link-no-style'><NotificationsIcon fontSize='large'></NotificationsIcon></Link>
                <Link className='link-no-style' to={"/perfil/1"}><AccountCircleIcon fontSize='large'></AccountCircleIcon></Link>
            </div>
        </header>
    )
}