import React from 'react'
import { Outlet } from "react-router";

import Navbar from "../../components/Navbar.jsx";
import Footer from '../../components/Footer.jsx';

import "./Layout.css"

export default function Layout() {
    return (
        <div className="layout-container">
            <Navbar />
            <main className="layout-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}