import React from 'react'
import { Link } from 'react-router';
import "./Footer.css"

export default function Footer() {
    return (
        <footer>
            <section>
                <div className='logo'>
                    <img/>
                    <span>Tienda sol</span>
                </div>
                <div className='copyrigth-text'>
                    ©2025 DDS Grupo 3. All rigths reserved.
                </div>
            </section>
            <section className='ecommerce-section'>
                <strong>Ecommerce</strong>
                <Link className="link-no-style" to={"/"}> <span>Incio</span></Link>
                <Link className="link-no-style" to={"/catalogo"}> <span>Catalogo</span></Link>
                <Link className="link-no-style" > <span>Carrito</span></Link>
            </section>
            <section>
                <strong>Informacion</strong>
                <Link className="link-no-style" > <span>FAQ</span></Link>
                <Link className="link-no-style" > <span>Sobre nosotros</span></Link>
                <Link className="link-no-style" > <span>Terminos y condiciones</span></Link>
            </section>
     
        </footer>
    )
}
