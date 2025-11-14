import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import HistorialPedidos from "../../components/HistorialPedidos"
import React from 'react';
import { useState } from 'react';
import "./Perfil.css"
import { useAuth } from '../../context/AuthContext';

import { 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Box, 
  Divider, 
  TextField, 
  Avatar,
  Stack,
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText 
} from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const PASSWORD_COMPLEXITY_REGEX = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+={}|[\]:;"'<>,.?/~`]).{8,}$/;

const FormularioCambiarContrasena = () => {
  const [passwords, setPasswords] = useState({
    actual: '',
    nueva: '',
    confirmar: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    let isValid = true;
    
    if (!PASSWORD_COMPLEXITY_REGEX.test(passwords.nueva)) {
      tempErrors.nueva = "La contraseña no cumple con los requisitos de seguridad.";
      isValid = false;
    }
    
    if (passwords.nueva !== passwords.confirmar) {
      tempErrors.confirmar = "Las contraseñas no coinciden.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswords(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Contraseñas válidas y complejas, actualizando...");
      // Lógica para actualizar la contraseña
    }
  };

  const checkRule = (regex) => regex.test(passwords.nueva);

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h6" sx={{ mb: 1 }}>Cambiar Contraseña</Typography>
      
      <Card variant="outlined" sx={{ p: 1.5, bgcolor: 'grey.50' }}>
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          La <strong>nueva contraseña</strong> debe cumplir:
        </Typography>
        <List dense sx={{ py: 0 }}>
          <ListItem disablePadding>
            <ListItemIcon sx={{ minWidth: 35 }}>
              {checkRule(/.{8,}/) ? <CheckCircleOutlineIcon color="success" fontSize="small" /> : <ErrorOutlineIcon color="error" fontSize="small" />}
            </ListItemIcon>
            <ListItemText primary="Mínimo 8 caracteres." />
          </ListItem>
          <ListItem disablePadding>
            <ListItemIcon sx={{ minWidth: 35 }}>
              {checkRule(/(?=.*[A-Z])/) ? <CheckCircleOutlineIcon color="success" fontSize="small" /> : <ErrorOutlineIcon color="error" fontSize="small" />}
            </ListItemIcon>
            <ListItemText primary="Mínimo 1 mayúscula." />
          </ListItem>
          <ListItem disablePadding>
            <ListItemIcon sx={{ minWidth: 35 }}>
              {checkRule(/(?=.*\d)/) ? <CheckCircleOutlineIcon color="success" fontSize="small" /> : <ErrorOutlineIcon color="error" fontSize="small" />}
            </ListItemIcon>
            <ListItemText primary="Mínimo 1 número." />
          </ListItem>
          <ListItem disablePadding>
            <ListItemIcon sx={{ minWidth: 35 }}>
              {checkRule(/(?=.*[!@#$%^&*()_+={}|[\]:;"'<>,.?/~`])/) ? <CheckCircleOutlineIcon color="success" fontSize="small" /> : <ErrorOutlineIcon color="error" fontSize="small" />}
            </ListItemIcon>
            <ListItemText primary="Mínimo 1 símbolo (ej: @, $, !)." />
          </ListItem>
        </List>
      </Card>
      
      <TextField 
        label="Contraseña Actual" 
        name="actual"
        type="password" 
        variant="outlined" 
        value={passwords.actual}
        onChange={handleChange}
        required 
      />
      <TextField 
        label="Nueva Contraseña" 
        name="nueva"
        type="password" 
        variant="outlined" 
        value={passwords.nueva}
        onChange={handleChange}
        required 
        error={!!errors.nueva}
        helperText={errors.nueva || "Define una nueva contraseña segura."}
      />
      <TextField 
        label="Confirmar Nueva Contraseña" 
        name="confirmar"
        type="password" 
        variant="outlined" 
        value={passwords.confirmar}
        onChange={handleChange}
        required
        error={!!errors.confirmar}
        helperText={errors.confirmar || "Repite la nueva contraseña para confirmar."}
      />
      <Button variant="contained" color="primary" type="submit" sx={{ mt: 1 }}>
        Guardar Nueva Contraseña
      </Button>
    </Box>
  );
};
const FormularioEditarDatos = ({ nombre, email, telefono }) => {
  const [formValues, setFormValues] = useState({
    nombre: nombre || '',
    email: email || '',
    telefono: telefono || ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    let isValid = true;

    if (!/^[a-zA-Z\s]+$/.test(formValues.nombre.trim())) {
      tempErrors.nombre = "El nombre solo puede contener letras y espacios.";
      isValid = false;
    }

    if (!/^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/.test(formValues.email)) {
      tempErrors.email = "Debe ser un formato de correo electrónico válido.";
      isValid = false;
    }

    if (formValues.telefono && !/^\d+$/.test(formValues.telefono.trim())) {
      tempErrors.telefono = "El teléfono solo puede contener números.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Datos válidos, enviando:", formValues);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h6">Editar Datos Personales</Typography>
      <TextField 
        label="Nombre completo" 
        name="nombre"
        variant="outlined" 
        value={formValues.nombre}
        onChange={handleChange}
        required
        error={!!errors.nombre}
        helperText={errors.nombre}
      />
      <TextField 
        label="Email" 
        name="email"
        variant="outlined" 
        type="email"
        value={formValues.email}
        onChange={handleChange}
        required
        error={!!errors.email}
        helperText={errors.email}
      />
      <TextField 
        label="Teléfono (Opcional)" 
        name="telefono"
        variant="outlined" 
        value={formValues.telefono}
        onChange={handleChange}
        type="tel"
        error={!!errors.telefono}
        helperText={errors.telefono}
      />
      <Button variant="contained" color="primary" type="submit" sx={{ mt: 1 }}>
        Guardar Cambios
      </Button>
    </Box>
  );
};

export default function Perfil(){
  // Estado para controlar qué formulario está abierto (null, 'password', 'data')
  const [formVisible, setFormVisible] = useState(null);
  const {user} = useAuth()

  const handleOpenForm = (formName) => {
    // Si el mismo formulario ya está abierto, lo cierra; si no, abre el nuevo.
    setFormVisible(formVisible === formName ? null : formName);
  };

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto', p: 3, gap: 3, display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h4" gutterBottom>
        Perfil
      </Typography>

      <Card elevation={3}>
        <CardContent>
          <Stack direction="row" spacing={3} alignItems="center">
            <Avatar sx={{ width: 80, height: 80, bgcolor: 'grey.800' }}>
              <PersonIcon sx={{ fontSize: 40 }} />
            </Avatar>
            <Box>
              <Typography variant="h6"><strong>Usuario: </strong>{user.nombre}</Typography>
              <Typography variant="subtitle1" color="text.secondary"><strong>Email: </strong>{user.email}</Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
      
      <Divider />

      <Card elevation={3}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Gestión de Cuenta
          </Typography>

          <Box sx={{ mb: 2 }}>
            <Button 
              startIcon={<LockIcon />}
              variant="outlined"
              onClick={() => handleOpenForm('password')}
              color={formVisible === 'password' ? 'secondary' : 'primary'}
            >
              {formVisible === 'password' ? 'Cerrar Formulario' : 'Cambiar Contraseña'}
            </Button>
            {formVisible === 'password' && <FormularioCambiarContrasena />}
          </Box>
          
          <Divider sx={{ my: 2 }} />

          <Box>
            <Button 
              startIcon={<PersonIcon />}
              variant="outlined"
              onClick={() => handleOpenForm('data')}
              color={formVisible === 'data' ? 'secondary' : 'primary'}
            >
              {formVisible === 'data' ? 'Cerrar Formulario' : 'Editar Datos Personales'}
            </Button>
            {formVisible === 'data' && (
              <FormularioEditarDatos 
                nombre={user.nombre} 
                email={user.email} 
                telefono={user.telefono}
              />
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

