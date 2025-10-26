import React from 'react'
import { Outlet } from "react-router";

import Navbar from "../../components/Navbar.jsx";
import Footer from '../../components/Footer.jsx';

export default function Layout(params) {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    )
}

