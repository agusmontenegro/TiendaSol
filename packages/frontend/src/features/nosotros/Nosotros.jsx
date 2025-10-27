import { Box, List, ListItem, Stack, Typography } from "@mui/material";
import React from "react";
import "./Nosotros.css";

export default function Nosotros() {
  return (
    <main>
      <Stack padding={10} gap={5}>
        <Typography variant="h4">¿Qué ofrecemos?</Typography>
        <Stack direction={"row"}>
          <Box width={"50%"}>
            <Typography variant="h6">Vendedores</Typography>
            <List>
              <ListItem>Panel para administrar ventas</ListItem>
              <ListItem>Publicá tus productos en minutos</ListItem>
              <ListItem>Gestión simple de stock</ListItem>
              <ListItem>Notificaciones en tiempo real</ListItem>
            </List>
          </Box>
          <Box width={"50%"}>
            <Typography variant="h6">Compradores</Typography>
            <List>
              <ListItem>Carrito y pagos rápidos</ListItem>
              <ListItem>Encontra rapido lo que necesitas</ListItem>
              <ListItem>Seguimiento de envio en vivo</ListItem>
              <ListItem>Disponibilidad en todo el pais</ListItem>
            </List>
          </Box>
        </Stack>
      </Stack>
    </main>
  );
}
