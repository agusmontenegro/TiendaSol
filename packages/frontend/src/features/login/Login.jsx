import './Login.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Spinner from '../../components/spinner/Spinner.jsx';
import { Link } from 'react-router-dom';

export default function Login() {
    const [usuario, setUsuario] = useState('');
    const [clave, setClave] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = () => {
        setLoading(true);
        setMensaje('');
        setTimeout(() => {
            setLoading(false);
            setMensaje(`Bienvenido, ${usuario || 'usuario'}`);
            navigate('/');
        }, 1500);
    };

    return (
        <div className="login-container">
            {loading && <Spinner />}
            <div className="login-card">
                <Link to="/" className="login-logo-link">
                    <h1 className="logo-text">Tienda Sol</h1>
                </Link>
                <h2>Aprovechá todos los beneficios ingresando a nuestra web</h2>
                <input
                    type="text"
                    placeholder="Correo electrónico o usuario"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={clave}
                    onChange={(e) => setClave(e.target.value)}
                />
                <button onClick={handleLogin}>Ingresar</button>
                {mensaje && <p className="login-mensaje">{mensaje}</p>}
            </div>
        </div>
    );
}
