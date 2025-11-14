import React, { useMemo, useReducer, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CircularProgress,
  Container,
  Divider,
  Grid,
  Paper,
  TextField,
  Typography,
  IconButton,
  Stack,
} from "@mui/material";
import { makeStyles } from "@mui/styles";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import { useCarrito } from "../../context/CartContext";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useProducto } from "../../hooks/useProducto";
import { MONEDAS } from "../../utils";
import { FilterChip } from "../catalogo/Catalogo";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
// Icono corregido: ArrowForwardIosNewIcon -> ArrowForwardIosIcon
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const mockImageUrl = "https://placehold.co/600x600/f0f0f0/333";
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

// para sacar esos molestos botoncitos adentro del input
const amountInput = makeStyles({
  input: {
    "& input[type=number]": {
      "-moz-appearance": "textfield",
    },
    "& input[type=number]::-webkit-outer-spin-button": {
      "-webkit-appearance": "none",
      margin: 0,
    },
    "& input[type=number]::-webkit-inner-spin-button": {
      "-webkit-appearance": "none",
      margin: 0,
    },
  },
});

export default function Producto() {
  const classes = amountInput();
  const { agregarProducto, loading } = useCarrito();
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: product, loading: loadingProducto, error } = useProducto(id);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const precioFormateado = useMemo(
    () =>
      product &&
      new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: MONEDAS[product.moneda],
      }).format(product.precio),
    [product]
  );

  const handleDecrement = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrement = () => {
    if (!product) return;
    setQuantity((prev) => (prev < product.stock ? prev + 1 : prev));
  };

  const handleQuantityChange = (event) => {
    const value = parseInt(event.target.value, 10);
    if (value >= 1) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;

    if (quantity > product.stock) {
      return (
        <Container sx={{ py: 8 }}>
          <Alert severity="info">No hay suficiente stock disponible.</Alert>
        </Container>
      );
    }

    agregarProducto(product, quantity);
    console.log(`Añadidas ${quantity} unidades de ${product.titulo}`);
  };

  const handleNextImage = () => {
    if (!product || product.fotos.length === 0) return;
    setActiveImageIndex((prevIndex) =>
      prevIndex === product.fotos.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrevImage = () => {
    if (!product || product.fotos.length === 0) return;
    setActiveImageIndex((prevIndex) =>
      prevIndex === 0 ? product.fotos.length - 1 : prevIndex - 1
    );
  };

  const handleThumbnailClick = (index) => {
    setActiveImageIndex(index);
  };

  if (loadingProducto || loading) {
    return (
      <Container
        sx={{
          py: 8,
          height: "100vh",
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ py: 8 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container sx={{ py: 8 }}>
        <Alert severity="info">Producto no encontrado.</Alert>
      </Container>
    );
  }

  const productImages =
    product.fotos && product.fotos.length > 0 && product.fotos[0] !== ""
      ? product.fotos
      : [mockImageUrl];

  // URL de la imagen activa
  const activeImageUrl =
    product.fotos[activeImageIndex] && product.fotos[activeImageIndex] !== ""
      ? `${BACKEND_URL}/${product.fotos[activeImageIndex]}`
      : mockImageUrl;

  return (
    <Stack direction={"row"} px={"30px"} py={4} spacing={8}>
      <Stack gap={1} direction={"row"}>
        {productImages.length > 1 && (
          <Stack
            direction="column"
            spacing={1.5} // Espacio entre thumbnails
            sx={{
              mt: 2, // Margen superior
              justifyContent: "start",
              flexWrap: "wrap", // Permitir que las miniaturas pasen a la siguiente línea si no caben
            }}>
            {productImages.map((fotoUrl, index) => (
              <Box
                key={index}
                component="img"
                src={
                  fotoUrl && fotoUrl !== mockImageUrl
                    ? `${BACKEND_URL}/${fotoUrl}`
                    : mockImageUrl
                }
                alt={`thumbnail ${product.titulo} ${index + 1}`}
                onClick={() => handleThumbnailClick(index)}
                sx={{
                  width: { xs: 60, md: 80 },
                  height: { xs: 60, md: 80 },
                  objectFit: "cover",
                  borderRadius: 1,
                  cursor: "pointer",
                  border: "2px solid",
                  borderColor:
                    activeImageIndex === index ? "primary.main" : "transparent",
                  opacity: activeImageIndex === index ? 1 : 0.7,
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    opacity: 1,
                    borderColor: "primary.light",
                  },
                }}
              />
            ))}
          </Stack>
        )}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            overflow: "hidden",
            borderRadius: 2,
          }}>
          <Box
            component="img"
            src={activeImageUrl}
            alt={`${product.titulo} - imagen ${activeImageIndex + 1}`}
            sx={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
              display: "block",
              border: "1px solid",
              borderColor: "grey.300",
              borderRadius: 2,
            }}
          />
          {productImages.length > 1 && (
            <>
              <IconButton
                onClick={handlePrevImage}
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: 16,
                  transform: "translateY(-50%)",
                  backgroundColor: "rgba(255, 255, 255, 0.7)",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 1)",
                  },
                }}
                aria-label="imagen anterior">
                <ArrowBackIosNewIcon fontSize="small" />
              </IconButton>
              <IconButton
                onClick={handleNextImage}
                sx={{
                  position: "absolute",
                  top: "50%",
                  right: 16,
                  transform: "translateY(-50%)",
                  backgroundColor: "rgba(255, 255, 255, 0.7)",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 1)",
                  },
                }}
                aria-label="siguiente imagen">
                <ArrowForwardIosIcon fontSize="small" />
              </IconButton>
            </>
          )}
        </Box>
      </Stack>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
        }}>
        {product.categorias.length > 0 && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2,
              gap: 1,
              color: "text.secondary",
            }}>
            {product.categorias.map((cat) => (
              <FilterChip
                key={cat._id}
                onClick={() => navigate(`/catalogo?categorias=${cat._id}`)}
                onDelete={undefined}
                label={cat.nombre}
              />
            ))}
          </Box>
        )}

        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ fontWeight: "bold" }}>
          {product.titulo}
        </Typography>
        <Typography
          component="a"
          href={`/catalogo/${product.vendedor?._id}`}
          variant="span"
          gutterBottom>
          Vendedor: {product.vendedor?.nombre}
        </Typography>

        <Typography
          variant="h5"
          component="p"
          sx={{
            color: "primary.main",
            fontWeight: "medium",
            my: 2,
          }}>
          {precioFormateado}
        </Typography>

        <Typography variant="body1" color="text.secondary" paragraph>
          {product.descripcion}
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Card
          variant="outlined"
          sx={{
            mt: "auto",
            backgroundColor: (theme) => theme.palette.grey[50],
          }}>
          <CardContent>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              alignItems={"center"}>
              <Typography>Cantidad: </Typography>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={8} md={7}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <IconButton
                      onClick={handleDecrement}
                      disabled={quantity <= 1}
                      aria-label="disminuir cantidad">
                      <RemoveIcon />
                    </IconButton>
                    <TextField
                      id="quantity"
                      type="number"
                      value={quantity}
                      className={classes.input}
                      onChange={handleQuantityChange}
                      slotProps={{
                        inputLabel: { shrink: true },
                        htmlInput: {
                          min: 1,
                          max: product.stock,
                          "aria-label": "cantidad",
                          style: { textAlign: "center" },
                        },
                      }}
                      sx={{
                        mx: 1,
                        width: "80px",
                        "& .MuiOutlinedInput-input": {
                          textAlign: "center",
                          padding: "10px",
                        },
                      }}
                    />
                    <IconButton
                      onClick={handleIncrement}
                      disabled={!product || quantity >= product.stock}
                      aria-label="aumentar cantidad">
                      <AddIcon />
                    </IconButton>
                  </Box>
                </Grid>
                <Grid item xs={6} sm={8}>
                  <Typography variant="body2" color="text.secondary">
                    ({product.stock} disponibles)
                  </Typography>
                </Grid>
              </Grid>
            </Stack>
          </CardContent>
          <CardActions>
            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<AddShoppingCartIcon />}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              fullWidth
              sx={{ py: 1.5 }}>
              {product.stock > 0 ? "Añadir al carrito" : "Sin Stock"}
            </Button>
          </CardActions>
        </Card>
      </Box>
    </Stack>
  );
}
