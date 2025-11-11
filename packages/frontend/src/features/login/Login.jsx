// frontend/src/features/login/Login.jsx
import "./Login.css";
import React, { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { loginService } from "../../service/usuarios.js";
import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Link,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined"; // Icono de candado

export default function Login() {
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await loginService(email, clave);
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
        <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
          <LockOutlinedIcon />
        </Avatar>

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

        {/* Subtítulo */}
        <Typography
          component="h2"
          variant="subtitle1"
          sx={{ textAlign: "center", mb: 3 }}>
          Aprovechá todos los beneficios ingresando a nuestra web
        </Typography>

        <Box component="form" onSubmit={handleLogin} sx={{ width: "100%" }}>
          <TextField
            label="Correo electrónico"
            type="email"
            variant="outlined"
            margin="normal"
            required
            fullWidth
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          <TextField
            label="Contraseña"
            type="password"
            variant="outlined"
            margin="normal"
            required
            fullWidth
            value={clave}
            onChange={(e) => setClave(e.target.value)}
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
              "Ingresar"
            )}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
