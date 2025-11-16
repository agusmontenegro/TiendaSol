import React, { useState, useEffect, useMemo } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Divider,
  Chip,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import InventoryIcon from "@mui/icons-material/Inventory";
import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import ModalEdicionProducto from "./ModalEdicionProducto";
import { useAuth } from "../../context/AuthContext";
import { useProductos } from "../../hooks/useProductos";
import { useSearchParams } from "react-router-dom";
import { parseFiltros } from "../catalogo/util";
import { actualizarProducto } from "../../service/productos";

const currencyMap = {
  dolar_usa: "USD",
  peso_arg: "$",
  real: "BRL",
};

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function GestionProductos() {
  const { user, token } = useAuth();
  const [searchParams] = useSearchParams();

  const [ordenamiento] = useState(
    () => searchParams.get("orden") || "precio-asc"
  );
  const [filtros] = useState(() => parseFiltros(searchParams));

  const opcionesConsulta = useMemo(() => {
    const filtrosGestion = {
      ...filtros,
      page: 1,
      limit: 100,
    };

    return {
      filtros: filtrosGestion,
      ordenamiento,
      vendedorId: user.id,
    };
  }, [filtros, ordenamiento, user.id]);

  const {
    data: productosData,
    loading: isLoading,
    error: isError,
  } = useProductos(opcionesConsulta);

  const productos = productosData?.data || [];

  const [productoAEditar, setProductoAEditar] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const theme = useTheme();

  const isLarge = useMediaQuery(theme.breakpoints.up("lg"));
  const isMedium = useMediaQuery(theme.breakpoints.up("md"));
  const isSmall = useMediaQuery(theme.breakpoints.up("sm"));

  const productsPerPage = isLarge ? 4 : isMedium ? 3 : isSmall ? 2 : 1;

  // --- Handlers de Carrusel ---

  const handleNextProduct = () => {
    setCarouselIndex((prevIndex) => {
      const maxIndex = Math.max(0, productos.length - productsPerPage);
      return Math.min(prevIndex + productsPerPage, maxIndex);
    });
  };

  const handlePrevProduct = () => {
    setCarouselIndex((prevIndex) => Math.max(prevIndex - productsPerPage, 0));
  };

  useEffect(() => {
    const maxIndex = Math.max(0, productos.length - productsPerPage);
    if (carouselIndex > maxIndex) {
      setCarouselIndex(maxIndex);
    }
  }, [productos.length, productsPerPage]);

  const handleOpenEdit = (producto) => setProductoAEditar(producto);
  const handleCloseEdit = () => setProductoAEditar(null);

  const handleGuardarCambios = async (formData, productoId) => {
    await actualizarProducto(formData, token, productoId);
    handleCloseEdit();
  };

  const getPhotoUrl = (photosArray) => {
    if (photosArray && photosArray.length > 0) {
      return `${BACKEND_URL}/${photosArray[0]}`;
    }
    return "https://via.placeholder.com/200x150?text=No+Image";
  };

  const getCurrency = (moneda) => {
    return currencyMap[moneda];
  };

  if (isLoading) {
    return (
      <Box sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6">Cargando productos...</Typography>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h6" color="error">
          Error al cargar los productos.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: "100%", overflow: "hidden", p: 2 }}>
      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        <InventoryIcon sx={{ verticalAlign: "middle", mr: 1 }} />
        Gestionar Mis Productos ({productos.length})
      </Typography>

      {productos.length === 0 ? (
        <Typography variant="body1" color="text.secondary">
          No tienes productos para gestionar. ¡Crea uno nuevo!
        </Typography>
      ) : (
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            width: "100%",
          }}>
          <IconButton
            onClick={handlePrevProduct}
            disabled={carouselIndex === 0}
            sx={{
              position: "absolute",
              left: 0,
              zIndex: 1,
              backgroundColor: "rgba(255,255,255,0.7)",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.9)" },
            }}>
            <ArrowBackIosIcon />
          </IconButton>

          <Box
            sx={{
              display: "flex",
              overflow: "hidden",
              width: "100%",
              mx: "auto",
            }}>
            <Box
              sx={{
                display: "flex",
                transition:
                  carouselIndex === 0 ? "none" : "transform 0.5s ease-in-out",
                transform: `translateX(-${(100 / productsPerPage) * carouselIndex}%)`,
                width: `${(productos.length / productsPerPage) * 100}%`,
                flexWrap: "nowrap",
              }}>
              {productos.map((producto) => (
                <Box
                  key={producto.id}
                  sx={{
                    flexShrink: 0,
                    flexBasis: `${100 / productsPerPage}%`,
                    maxWidth: `${100 / productsPerPage}%`,
                    width: `40px`,
                    p: 1,
                    boxSizing: "border-box",
                  }}>
                  <Card
                    elevation={3}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                      boxSizing: "border-box",
                    }}>
                    <Box
                      sx={{
                        width: "100%",
                        height: 180,
                        overflow: "hidden",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        backgroundColor: "#f0f0f0",
                      }}>
                      <img
                        src={getPhotoUrl(producto.fotos)}
                        alt={`Imagen de ${producto.titulo}`}
                        style={{
                          maxWidth: "100%",
                          maxHeight: "100%",
                          objectFit: "contain",
                        }}
                      />
                    </Box>

                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ minHeight: 60 }}>
                        <Typography
                          variant="h6"
                          component="div"
                          sx={{ fontWeight: "bold" }}>
                          {producto.titulo}
                        </Typography>
                      </Box>

                      <Divider sx={{ my: 1.5 }} />

                      <Box>
                        <Typography
                          variant="body1"
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "5px",
                          }}>
                          <strong>Precio:</strong>{" "}
                          {getCurrency(producto.moneda.toLowerCase())}{" "}
                          {producto.precio.toLocaleString()}
                        </Typography>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}>
                          <Typography
                            variant="body2"
                            sx={{ display: "flex", alignItems: "center" }}
                            color={
                              producto.stock > 0 ? "text.primary" : "error"
                            }>
                            Stock: {producto.stock} unidades
                          </Typography>
                          <Chip
                            label={producto.activo ? "ACTIVO" : "INACTIVO"}
                            color={producto.activo ? "success" : "default"}
                            size="small"
                            sx={{ fontWeight: "bold" }}
                          />
                        </Box>
                      </Box>
                    </CardContent>

                    <CardActions sx={{ borderTop: "1px solid #eee" }}>
                      <Button
                        startIcon={<ModeEditOutlineIcon />}
                        size="small"
                        color="primary"
                        onClick={() => handleOpenEdit(producto)}>
                        Editar
                      </Button>
                    </CardActions>
                  </Card>
                </Box>
              ))}
            </Box>
          </Box>

          <IconButton
            onClick={handleNextProduct}
            disabled={carouselIndex >= productos.length - productsPerPage}
            sx={{
              position: "absolute",
              right: 0,
              zIndex: 1,
              backgroundColor: "rgba(255,255,255,0.7)",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.9)" },
            }}>
            <ArrowForwardIosIcon />
          </IconButton>
        </Box>
      )}

      {productoAEditar && (
        <ModalEdicionProducto
          open={!!productoAEditar}
          onClose={handleCloseEdit}
          producto={productoAEditar}
          onSave={handleGuardarCambios}
        />
      )}
    </Box>
  );
}
