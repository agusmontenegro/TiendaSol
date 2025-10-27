import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import HistorialPedidos from "../../components/HistorialPedidos"
import "./Perfil.css"



const items = [
  {
    "producto": {
      "id": "P001",
      "vendedor": "U002",
      "titulo": "Remera Negra Oversize",
      "descripcion": "Remera de algodón premium, corte oversize.",
      "categorias": ["Ropa"],
      "precio": 14999.99,
      "moneda": "ARS",
      "stock": 50,
      "activo": true,
      "fotos": ["remera-negra.jpg"]
    },
    "cantidad": 2,
    "precioUnitario": 14999.99,
    "subtotal": 29999.98
  },
  {
    "producto": {
      "id": "P002",
      "vendedor": "U002",
      "titulo": "Celular Galaxy S23",
      "descripcion": "Smartphone Samsung con 256GB de almacenamiento.",
      "categorias": ["Tecnología"],
      "precio": 899999.00,
      "moneda": "ARS",
      "stock": 10,
      "activo": true,
      "fotos": ["s23.jpg"]
    },
    "cantidad": 1,
    "precioUnitario": 34999.50,
    "subtotal": 34999.50
  }
]

const pedidos = [
  {
    id: 1,
    fecha: '20/10/2025',
    total: 1800,
    direccion: 'Av. Pepita 1856, CABA, Argentina',
    items: items,
    estado: "ENTREGADO"
  },
  {
    id: 2,
    fecha: '20/10/2025',
    total: 2700,
    direccion: 'Av. Pepita 1856, CABA, Argentina',
    items: items,
    estado: "ENTREGADO"
  },
  {
    id: 3,
    fecha: '20/10/2025',
    total: 2700,
    direccion: 'Av. Pepita 1856, CABA, Argentina',
    items: items,
    estado: "CANCELADO"
  },
];



<<<<<<< HEAD
export default function Perfil(){
    return (
        <main className='profile-main'>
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
=======
export default function Perfil() {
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
        <HistorialPedidos pedidos={pedidos} />
      </section>
>>>>>>> 6fac80a1a328d43e364192b90b4f6aded92ee9e1

    </main>)
}