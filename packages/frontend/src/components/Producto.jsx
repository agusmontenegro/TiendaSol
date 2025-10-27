/* eslint-disable react/prop-types */
import React, { useMemo, useState } from "react";
import {
  Box,
  Chip,
  Skeleton,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Grid,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function Producto({ producto = {} }) {
  const [open, setOpen] = useState(false);

  const moneda = useMemo(() => {
    if (producto.moneda === "peso_arg") return "$";
    if (producto.moneda === "dolar_usa") return "USD";
    if (producto.moneda === "real") return "R$";
    return ""; // fallback
  }, [producto.moneda]);

  const handleOpen = (e) => {
    // si viene de un <a> con href, prevenimos navegación (en caso de integrar)
    if (e?.preventDefault) e.preventDefault();
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

  return (
    <Box width={"100%"} sx={{ aspectRatio: 1, position: "relative" }}>
      <Stack
        direction={"row"}
        gap={1}
        sx={{
          color: "black",
          fontSize: "18px",
          position: "absolute",
          top: 10,
          left: 10,
          display: "flex",
          gap: 0.5,
          zIndex: 2,
        }}>
        {(producto.categorias || []).slice(0, 2).map((categoria) => (
          <Chip
            key={`${producto._id}|${categoria._id || categoria.nombre}`}
            label={categoria.nombre}
            size="small"
            sx={{
              backgroundColor: "primary.main",
              color: "white",
              mr: 0.5,
            }}
          />
        ))}
        {(producto.categorias || []).length > 2 && (
          <Chip
            label={`+${(producto.categorias || []).length - 2}`}
            size="small"
            sx={{
              backgroundColor: "primary.main",
              color: "white",
            }}
          />
        )}
      </Stack>
      <img
        style={{ aspectRatio: 1, width: "100%", objectFit: "cover" }}
        src={producto.imagen || "https://placehold.co/350"}
        alt={`${producto.titulo || "Producto"} Imagen`}
      />

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px: 0.5,
            }}>
            <Typography
              sx={{ color: "black", maxWidth: "75%", fontSize: "18px" }}>
              {producto.titulo || "Sin título"}
            </Typography>
            <Typography
              sx={{ fontWeight: 600, maxWidth: "25%", fontSize: "18px" }}>
              {moneda} {producto.precio ?? "-"}
            </Typography>
          </Box>
          <Typography sx={{ fontSize: "12px" }}>
            Vendedor {producto.vendedor?.nombre || "TiendaSol"}
          </Typography>
        </Box>

        {/* Reemplazamos el anchor por un botón que abre el modal */}
        <Button
          onClick={handleOpen}
          variant="text"
          sx={{
            color: "black",
            textDecoration: "underline",
            textDecorationColor: "primary.main",
            fontSize: "14px",
            alignSelf: "flex-start",
            p: 0,
            minWidth: 0,
          }}
          aria-haspopup="dialog"
          aria-controls={`product-dialog-${producto._id}`}>
          Ver
        </Button>
      </Box>

      {/* DIALOG: Pop-up con info del producto */}
      <ProductDetailsDialog
        open={open}
        onClose={handleClose}
        product={producto}
      />
    </Box>
  );
}

/* ---------- Dialog reutilizable dentro del mismo archivo ---------- */
function ProductDetailsDialog({ open, onClose, product = {} }) {
  if (!open) return null;

  const vendedor = product.vendedor?.nombre || product.seller || "TiendaSol";
  const descripcion =
    product.descripcion ||
    product.descripcion_corta ||
    product.description ||
    "Sin descripción disponible.";

  return (
    <Dialog
      fullWidth
      maxWidth="md"
      open={open}
      onClose={onClose}
      aria-labelledby={`product-dialog-title-${product._id}`}>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
        <Typography id={`product-dialog-title-${product._id}`} variant="h6">
          {product.titulo || "Producto"}
        </Typography>
        <IconButton aria-label="cerrar" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={2}>
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                width: "100%",
                height: { xs: 220, md: 320 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#fafafa",
                borderRadius: 1,
                p: 1,
              }}>
              <img
                src={product.imagen || "https://placehold.co/350"}
                alt={product.titulo || "Imagen producto"}
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={7}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {product.titulo}
              </Typography>

              <Typography
                variant="subtitle1"
                color="primary"
                sx={{ fontWeight: 700 }}>
                {product.moneda === "peso_arg"
                  ? "$"
                  : product.moneda === "dolar_usa"
                    ? "USD"
                    : product.moneda === "real"
                      ? "R$"
                      : ""}{" "}
                {product.precio ?? "-"}
              </Typography>

              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Vende: <strong>{vendedor}</strong>
              </Typography>

              <Typography variant="body2" sx={{ mt: 1 }}>
                {descripcion}
              </Typography>

              <Box component="ul" sx={{ mt: 1, pl: 2 }}>
                {product.sku && (
                  <li>
                    <strong>SKU:</strong> {product.sku}
                  </li>
                )}
                {typeof product.stock !== "undefined" && (
                  <li>
                    <strong>Stock:</strong> {product.stock}
                  </li>
                )}
                {(product.categorias || []).length > 0 && (
                  <li>
                    <strong>Categoría:</strong>{" "}
                    {(product.categorias || []).map((c) => c.nombre).join(", ")}
                  </li>
                )}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button
          component="a"
          href={`/producto/${product._id}`}
          variant="contained"
          color="primary">
          Ir a la ficha
        </Button>
        <Button onClick={onClose} variant="outlined">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
}

/* ---------- Skeleton (sin cambios) ---------- */
export function ProductoSkeleton() {
  return (
    <Box
      width={"350px"}
      sx={{ aspectRatio: 1, display: "flex", flexDirection: "column", gap: 1 }}>
      <Skeleton
        animation="wave"
        variant="rectangular"
        width={"100%"}
        height={"100%"}
      />
      <Box sx={{}}>
        <Skeleton
          animation="wave"
          variant="rectangular"
          width={"100%"}
          height={30}
        />
      </Box>
    </Box>
  );
}
