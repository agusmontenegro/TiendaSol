import React from 'react'
import { Link } from 'react-router';
import "./Sidebar.css"
import CloseIcon from '@mui/icons-material/Close';



export default function Sidebar({setShowSidebar}) {

  return (
    <aside className='sidebar-container'>
       <CloseIcon
        onClick={()=> setShowSidebar(false)}
        fontSize='large'
      ></CloseIcon>
      <nav>
        <ul>
           <li><Link className="link-no-style" to={"/"}>Inicio</Link></li> 
           <li><Link className="link-no-style" to={"/catalogo"}>Catalogo</Link></li>
           <li><Link className="link-no-style" to={"/carrito"}>Carrito</Link></li> 
           <li><Link className="link-no-style">Sobre nosotros</Link></li>
        </ul>

      </nav>
    </aside>
  )
}
