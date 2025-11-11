// frontend/src/features/register/Register.jsx
import "../login/Login.css"; // Reutilizamos estilos del login para consistencia
import React, { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { registerService } from "../../service/usuarios.js";
import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Grid,
  Link,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
    telefono: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.confirmPassword) {
      return setError("Las contraseñas no coinciden");
    }
    if (formData.password.length < 8) {
      return setError("La contraseña debe tener al menos 8 caracteres");
    }

    setLoading(true);
    try {
      const { confirmPassword, ...dataToSend } = formData;

      const response = await registerService(dataToSend);

      login(response.usuario, response.token);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: (theme) => theme.palette.grey[100],
        padding: 2,
      }}>
      <Paper
        elevation={6}
        sx={{
          padding: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: 400,
          width: "100%",
        }}>
        <Link
          component={RouterLink}
          to="/"
          underline="none"
          variant="h4"
          sx={{
            fontWeight: "bold",
            color: "primary.main",
            textDecoration: "none",
            mb: 1,
          }}>
          Tienda Sol
        </Link>
        <Typography
          component="h2"
          variant="subtitle1"
          sx={{ textAlign: "center", mb: 3 }}>
          Creá tu cuenta para empezar a comprar
        </Typography>

        {/* Formulario */}
        <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
          <TextField
            label="Nombre completo"
            name="nombre"
            variant="outlined"
            margin="normal"
            required
            fullWidth
            autoFocus
            value={formData.nombre}
            onChange={handleChange}
            disabled={loading}
          />
          <TextField
            label="Correo electrónico"
            name="email"
            type="email"
            variant="outlined"
            margin="normal"
            required
            fullWidth
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
          />
          <TextField
            label="Teléfono (opcional)"
            name="telefono"
            type="tel"
            variant="outlined"
            margin="normal"
            fullWidth
            value={formData.telefono}
            onChange={handleChange}
            disabled={loading}
          />
          <TextField
            label="Contraseña"
            name="password"
            type="password"
            variant="outlined"
            margin="normal"
            required
            fullWidth
            helperText="Mínimo 8 caracteres"
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
          />
          <TextField
            label="Confirmar contraseña"
            name="confirmPassword"
            type="password"
            variant="outlined"
            margin="normal"
            required
            fullWidth
            value={formData.confirmPassword}
            onChange={handleChange}
            disabled={loading}
          />

          {error && (
            <Alert severity="error" sx={{ width: "100%", mt: 1, mb: 1 }}>
              {error}
            </Alert>
          )}

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            disabled={loading}
            sx={{ mt: 3, mb: 2, py: 1.5 }}>
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Crear cuenta"
            )}
          </Button>

          <Grid container justifyContent="flex-end">
            <Grid item>
              <Link component={RouterLink} to="/login" variant="body2">
                ¿Ya tenés una cuenta? Iniciá sesión
              </Link>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
}
