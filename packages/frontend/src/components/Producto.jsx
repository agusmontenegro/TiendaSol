/* eslint-disable react/prop-types */
import { Box, Chip, Skeleton, Stack, Typography } from "@mui/material";
import React, { useMemo } from "react";

export default function Producto({ producto }) {
  const moneda = useMemo(() => {
    if (producto.moneda === "peso_arg") return "$";
    if (producto.moneda === "dolar_usa") return "USD";
    if (producto.moneda === "real") return "R$";
  }, []);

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
        }}>
        {producto.categorias.slice(0, 2).map((categoria) => (
          <Chip
            key={`${producto._id}|${categoria._id}`}
            label={categoria.nombre}
            size="small"
            sx={{
              backgroundColor: "primary.main",
              color: "white",
            }}
          />
        ))}
        {producto.categorias.length > 2 && (
          <Chip
            label="+2"
            size="small"
            sx={{
              backgroundColor: "primary.main",
              color: "white",
            }}
          />
        )}
      </Stack>
      <img
        style={{ aspectRatio: 1, width: "100%" }}
        src="https://placehold.co/350"
        alt={`${producto.titulo} Imagen`}
      />
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
            <Typography
              sx={{ color: "black", maxWidth: "75%", fontSize: "18px" }}>
              {producto.titulo}
            </Typography>
            <Typography
              sx={{ fontWeight: 600, maxWidth: "25%", fontSize: "18px" }}>
              {moneda} {producto.precio}
            </Typography>
          </Box>
          <Typography sx={{ fontSize: "12px" }}>
            Vendedor {producto.vendedor.nombre}
          </Typography>
        </Box>
        <Typography
          variant="caption"
          component="a"
          href={`/producto/${producto._id}`}
          sx={{
            color: "black",
            textDecoration: "underline",
            textDecorationColor: "primary.main",
            fontSize: "14px",
          }}>
          Ver
        </Typography>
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
