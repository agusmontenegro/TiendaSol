import React from 'react'
import { Link } from 'react-router';
import "./Footer.css"

export default function Footer() {
    return (
        <footer>
            <section>
                <div className='logo'>
                    <span>Tienda sol</span>
                </div>
                <div className='copyrigth-text'>
                    ©2025 DDS Grupo 3. All rigths reserved.
                </div>
            </section>
            <section className='ecommerce-section'>
                <strong>Ecommerce</strong>
                <Link className="link-no-style" to={"/"}> <span>Inicio</span></Link>
                <Link className="link-no-style" to={"/catalogo"}> <span>Catalogo</span></Link>
<<<<<<< HEAD:packages/frontend/src/components/Footer.jsx
                <Link className="link-no-style" to={"/carrito"} > <span>Carrito</span></Link>
=======
                <Link className="link-no-style" to={"/carrito"}> <span>Carrito</span></Link>
>>>>>>> 6fac80a1a328d43e364192b90b4f6aded92ee9e1:packages/frontend/src/components/footer/Footer.jsx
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
