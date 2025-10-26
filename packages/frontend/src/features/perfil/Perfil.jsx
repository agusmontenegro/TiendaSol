import React from 'react'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import HistorialPedidos from "../../components/HistorialPedidos"
import "./Perfil.css"

const pedidos = [
    {
      id: 1,
      fecha: '20/10/2025',
      total: 1800,
      direccion: 'Av. Pepita 1856, CABA, Argentina',
      items: ['Remera blanca', 'Pantalón azul'],
      estado: "ENTREGADO"
    },
    {
      id: 2,
      fecha: '20/10/2025',
      total: 2700,
      direccion: 'Av. Pepita 1856, CABA, Argentina',
      items: ['Campera negra', 'Zapatillas'],
      estado: "ENTREGADO"
    },
    {
      id: 3,
      fecha: '20/10/2025',
      total: 2700,
      direccion: 'Av. Pepita 1856, CABA, Argentina',
      items: ['Gorra', 'Buzo gris'],
      estado: "CANCELADO"
    },
  ];

export default function Perfil(){
    return (
        <main>
            <section className='profile-section'>
                <h2>Perfil</h2>
                <div className="profile-container">
                    <AccountCircleIcon id='profile-icon'></AccountCircleIcon>
                    <div>
                        <span><strong>Usuario:</strong> usuarioHardcodeado</span>
                        <span><strong>Email:</strong> usuarioHardcodeado@gmail.com</span>
                    </div>
                </div>
                <HistorialPedidos pedidos={pedidos}/>
            </section>

         </main>)
}