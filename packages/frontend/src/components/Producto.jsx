/* eslint-disable react/prop-types */
import React, { useMemo } from "react";
import { Box, Chip, Skeleton, Typography, Link, Stack } from "@mui/material";
import { MONEDAS } from "../utils";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export default function Producto({ producto = {} }) {
  const precioFormateado = useMemo(
    () =>
      producto &&
      new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: MONEDAS[producto.moneda],
      }).format(producto.precio),
    [producto]
  );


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
        src={ producto.fotos.length > 0 && producto.fotos[0] !== ""?`${BACKEND_URL}/static/${producto.fotos[0].replace('public/', '')}`:"https://placehold.co/350"}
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
              {precioFormateado}
            </Typography>
          </Box>
          <Typography sx={{ fontSize: "12px" }}>
            Vendedor {producto.vendedor?.nombre || "TiendaSol"}
          </Typography>
        </Box>

        <Link
          href={`/producto/${producto._id}`}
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
        </Link>
      </Box>
    </Box>
  );
}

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
