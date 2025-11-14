import {
  Box,
  Button,
  Grid,
  List,
  ListItem,
  Stack,
  Typography,
} from "@mui/material";
import React, { Link } from "react-router-dom";
import Producto, { ProductoSkeleton } from "../../components/Producto";
import { useProductos } from "../../hooks/useProductos";
import { useMemo } from "react";

const PageLimit = { page: 1, limit: 4 };
const CategoriaBebidasID = "68dc53ee31926c3bc3a4aeaa";

export default function Home() {
  const filtrosRecientes = useMemo(
    () => ({
      ...PageLimit,
      categorias: [],
    }),
    []
  );
  const {
    data: productosRecientes,
    loading: isLoadingRecientes,
    error: isErrorRecientes,
  } = useProductos({
    filtros: filtrosRecientes,
    ordenamiento: "most-recent",
  });
  const filtrosDeportivo = useMemo(
    () => ({
      page: 1,
      limit: 4,
      categorias: [CategoriaBebidasID],
    }),
    []
  );
  const {
    data: productosDeportivo,
    loading: isLoadingDeportivo,
    error: isErrorDeportivo,
  } = useProductos({
    filtros: filtrosDeportivo,
    ordenamiento: "most-recent",
  });

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <Stack width={"100%"}>
        <Box
          width={"100%"}
          display={"flex"}
          padding={10}
          flexDirection={"column"}
          gap={1}
          color="white"
          bgcolor={"primary.main"}>
          <Typography component={"h1"} variant="h2">
            TiendaSol
          </Typography>
          <Typography component={"span"} variant="h6">
            Mercado de vendedores independientes.
          </Typography>
          <Typography component={"span"} variant="h6">
            Buscá. Comprá. Vendé.
          </Typography>
          <Typography
            variant="secondary"
            sx={{ textUnderlineOffset: 2 }}
            component={"a"}
            color="white"
            href="/catalogo">
            Ir al catálogo
          </Typography>
        </Box>
        <Box px={10} py={5}>
          <Box
            width={"100%"}
            display={"flex"}
            flexDirection={"column"}
            gap={1}
            color="black">
            <Typography component={"h1"} variant="h4">
              Productos
            </Typography>
            <Grid
              container
              minHeight={350}
              width={"100%"}
              spacing={6}
              sx={{ mt: 2 }}>
              {isLoadingRecientes &&
                [1, 2, 3, 4].map((_, i) => (
                  <Grid
                    width={"fit-content"}
                    item
                    size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                    key={`skeletonRecientes-${i}`}>
                    <ProductoSkeleton width={"100%"} />
                  </Grid>
                ))}
              {isErrorRecientes && (
                <Typography variant="h5" component="h2" gutterBottom>
                  Error
                </Typography>
              )}
              {!isLoadingRecientes &&
                !isErrorRecientes &&
                productosRecientes.data.map((product, index) => (
                  <Grid
                    item
                    size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                    key={product._id}>
                    <Producto producto={product} />
                  </Grid>
                ))}
            </Grid>
            <Typography
              component={"a"}
              href={`/catalogo`}
              sx={{
                width: "fit-content",
                alignSelf: "center",
                color: "white",
                padding: 1,
                textDecoration: "none",
                borderRadius: 1,
                backgroundColor: "primary.main",
              }}>
              Ver todos
            </Typography>
          </Box>
          <Box
            width={"100%"}
            display={"flex"}
            flexDirection={"column"}
            gap={1}
            color="black">
            <Typography component={"h1"} variant="h4">
              Bebidas sin Alcohol
            </Typography>
            <Grid
              container
              minHeight={350}
              width={"100%"}
              spacing={6}
              sx={{ mt: 2 }}>
              {isLoadingDeportivo &&
                [1, 2, 3, 4].map((_, i) => (
                  <Grid
                    width={"fit-content"}
                    item
                    size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                    key={`skeletonDeportivo-${i}`}>
                    <ProductoSkeleton />
                  </Grid>
                ))}
              {isErrorDeportivo && (
                <Typography variant="h5" component="h2" gutterBottom>
                  Error
                </Typography>
              )}
              {!isLoadingDeportivo &&
                !isErrorDeportivo &&
                productosDeportivo.data.map((product, index) => (
                  <Grid
                    item
                    size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                    key={product._id}>
                    <Producto producto={product} />
                  </Grid>
                ))}
            </Grid>
            <Typography
              component={"a"}
              href={`/catalogo?categorias=${CategoriaBebidasID}`}
              sx={{
                width: "fit-content",
                alignSelf: "center",
                color: "white",
                padding: 1,
                textDecoration: "none",
                borderRadius: 1,
                backgroundColor: "primary.main",
              }}>
              Ver todas las bebidas
            </Typography>
          </Box>
        </Box>
      </Stack>
    </main>
  );
}
