/* eslint-disable react/prop-types */
import "./Catalogo.css";
import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  InputLabel,
  MenuItem,
  Modal,
  Pagination,
  Radio,
  RadioGroup,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import Producto, { ProductoSkeleton } from "../../components/Producto";
import AddIcon from "@mui/icons-material/Add";
import { useParams, useSearchParams } from "react-router-dom";
import { useProductos } from "../../hooks/useProductos";
import { useModal } from "../../hooks/useModal";
import { useCategorias } from "../../hooks/useCategorias";
import { ordenamientos, parseFiltros } from "./util";

const successChipSx = {
  backgroundColor: "primary.main",
  color: "white",
  fontWeight: 500,
  "& .MuiChip-deleteIcon": {
    color: "rgba(255, 255, 255, 0.8)",
    "&:hover": {
      color: "white",
    },
  },
};

const removeCategoryFilter = (categoryId, currentFilters) => ({
  ...currentFilters,
  categorias: currentFilters.categorias.filter((id) => id !== categoryId),
});

export const FilterChip = ({ label, onDelete, ...props }) => (
  <Chip
    label={label}
    onDelete={onDelete}
    sx={successChipSx}
    size="small"
    {...props}
  />
);

const AddFilterButton = ({ onClick, ariaLabel }) => (
  <Button
    aria-label={ariaLabel}
    variant="outlined"
    size="small"
    onClick={onClick}
    color="inherit"
    sx={{
      minWidth: "24px",
      height: "24px",
      borderRadius: "50%",
      p: 0,
      fontSize: "0.75rem",

      borderColor: "grey.400",
      color: "text.secondary",
      "&:hover": {
        borderColor: "grey.600",
        backgroundColor: "grey.100",
      },
    }}>
    <AddIcon sx={{ fontSize: 15 }} />
  </Button>
);

export default function Catalogo() {
  const { vendedorId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [ordenamiento, setOrdenamiento] = useState(
    () => searchParams.get("orden") || "precio-asc"
  );
  const [filtros, setFiltros] = useState(() => parseFiltros(searchParams));
  const {
    data: productos,
    loading: isLoading,
    error: isError,
  } = useProductos({ filtros, ordenamiento, vendedorId });
  const {
    data: categorias,
    loading: isCatsLoading,
    error: isCatsError,
  } = useCategorias();

  const filtrosModal = useModal(filtros);
  const ordenModal = useModal(ordenamiento);

  const rangoPrecioLabel = useMemo(() => {
    const { precioMinimo, precioMaximo } = filtros;
    const minDefinido = precioMinimo && precioMinimo !== 0;
    const maxDefinido = precioMaximo && precioMaximo !== 0;
    if (!minDefinido && maxDefinido) return `Menos de ${precioMaximo}`;
    if (minDefinido && !maxDefinido) return `Más de ${precioMinimo}`;
    if (minDefinido && maxDefinido)
      return `Desde $${precioMinimo} hasta $${precioMaximo}`;
  }, [filtros.precioMinimo, filtros.precioMaximo]);

  const categoriasMap = useMemo(() => {
    return categorias.reduce((acc, categoria) => {
      acc[categoria._id] = categoria;
      return acc;
    }, {});
  }, [categorias]);

  // maneja la sincro de los filtros y los params
  useEffect(() => {
    const paramsMap = {
      orden: ordenamiento !== "precio-asc" ? ordenamiento : null,
      termino: filtros.termino || null,
      precioMinimo: filtros.precioMinimo || null,
      precioMaximo: filtros.precioMaximo || null,
      page: filtros.page !== 1 ? filtros.page : null,
    };

    const newParams = new URLSearchParams();
    Object.entries(paramsMap).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value.toString());
      }
    });

    filtros.categorias.forEach((catId) => {
      newParams.append("categorias", catId);
    });

    setSearchParams(newParams, { replace: true });
  }, [filtros, ordenamiento, setSearchParams]);

  return (
    <main>
      {categorias && !isCatsLoading && !isCatsError && (
        <FiltrosModal
          open={filtrosModal.isOpen}
          handleClose={filtrosModal.close}
          draft={filtrosModal.draft}
          setDraft={filtrosModal.setDraft}
          onApply={() => {
            setFiltros((prev) => ({
              ...filtrosModal.draft,
              page: 1,
            }));
            filtrosModal.close();
          }}
          categorias={categorias}
        />
      )}
      <OrdenModal
        open={ordenModal.isOpen}
        handleClose={ordenModal.close}
        draft={ordenModal.draft}
        setDraft={ordenModal.setDraft}
        onApply={() => {
          setOrdenamiento(ordenModal.draft);
          ordenModal.close();
        }}
      />
      <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 400, mb: 4 }}>
          Catálogo
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
            mb: 2,
            gap: { xs: 2, md: 0 },
          }}>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            flexWrap="wrap">
            <Typography
              variant="body2"
              component="span"
              sx={{ fontWeight: 500, color: "text.secondary" }}>
              Filtros:
            </Typography>
            {filtros.categorias.slice(0, 2).map((cat) => (
              <FilterChip
                key={cat}
                label={`Categoria: ${categoriasMap[cat]?.nombre}`}
                onDelete={() =>
                  setFiltros((prev) => removeCategoryFilter(cat, prev))
                }
              />
            ))}
            {filtros.categorias.length > 2 && (
              <FilterChip label={`+${filtros.categorias.length - 2}`} />
            )}
            {filtros.termino && (
              <FilterChip
                label={`Buscador: ${filtros.termino}`}
                onDelete={() =>
                  setFiltros((prev) => ({ ...prev, termino: undefined }))
                }
              />
            )}
            {rangoPrecioLabel && (
              <FilterChip
                label={rangoPrecioLabel}
                onDelete={() =>
                  setFiltros((prev) => ({
                    ...prev,
                    precioMaximo: undefined,
                    precioMinimo: undefined,
                  }))
                }
              />
            )}
            <AddFilterButton
              ariaLabel={"Agregar Filtro"}
              onClick={() => filtrosModal.open()}
            />
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Typography
              variant="body2"
              component="span"
              sx={{ fontWeight: 500, color: "text.secondary" }}>
              Ordenar por:
            </Typography>
            <FilterChip label={ordenamientos[ordenamiento].label} />
            <AddFilterButton
              ariaLabel={"Cambiar Ordenamiento"}
              onClick={() => ordenModal.open()}
            />
          </Stack>
        </Box>
        <Box sx={{ borderBottom: 1, borderColor: "grey.300", my: 2 }} />
        <Grid container minHeight={350} spacing={3} sx={{ mt: 2 }}>
          {isError && (
            <Typography variant="h5" component="h2" gutterBottom>
              Error
            </Typography>
          )}
          {!isLoading && !isError && productos.data.length == 0 && (
            <Typography
              width={"100%"}
              textAlign={"center"}
              variant="h6"
              component="span">
              No hay productos para los filtros seleccionados.
            </Typography>
          )}
          {isLoading &&
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((_, i) => (
              <Grid
                justifyContent={"space-between"}
                item
                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                key={i}>
                <ProductoSkeleton width={"100%"} />
              </Grid>
            ))}
          {!isLoading &&
            !isError &&
            productos.data.map((product, index) => (
              <Grid
                justifyContent={"space-between"}
                item
                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                key={product._id}>
                <Producto producto={product} />
              </Grid>
            ))}
        </Grid>
        <Box
          width={"100%"}
          mt={5}
          alignContent={"center"}
          justifyContent={"center"}
          display={"flex"}>
          <Pagination
            count={productos?.totalPaginas}
            page={filtros.page}
            onChange={(_, newPage) =>
              setFiltros((prev) => ({ ...prev, page: newPage }))
            }
          />
        </Box>
      </Container>
    </main>
  );
}

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "90%", sm: 400 },
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 0,
  borderRadius: 2,
};

const FiltrosModal = ({
  open,
  handleClose,
  draft,
  setDraft,
  onApply,
  categorias,
}) => {
  return (
    <Modal open={open} onClose={handleClose}>
      <Card sx={modalStyle}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Filtrar Productos
          </Typography>
          <Stack spacing={3} mt={3}>
            <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
              <InputLabel id="demo-simple-select-standard-label">
                Categorias
              </InputLabel>
              <Select
                labelId="demo-simple-select-standard-label"
                id="demo-simple-select-standard"
                value={draft.categorias}
                multiple
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    categorias: e.target.value,
                  }))
                }
                label="Categorias">
                {categorias.map((cat) => (
                  <MenuItem key={cat._id} value={cat._id}>
                    {cat.nombre}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl component="fieldset">
              <Stack spacing={1}>
                <FormLabel component="legend">Precio ($)</FormLabel>
                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField
                    label="Mínimo"
                    type="number"
                    size="small"
                    name="min"
                    value={draft?.precioMinimo ?? undefined}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        precioMinimo: e.target.valueAsNumber,
                      }))
                    }
                  />
                  <Typography variant="body2">—</Typography>

                  <TextField
                    label="Máximo"
                    type="number"
                    size="small"
                    name="max"
                    value={draft?.precioMaximo ?? undefined}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        precioMaximo: e.target.valueAsNumber,
                      }))
                    }
                  />
                </Stack>
              </Stack>
            </FormControl>
            <FormControl component="fieldset">
              <TextField
                label="Buscador"
                placeholder="Zapatillas Naik"
                type="text"
                size="small"
                name="search"
                value={draft?.termino ?? undefined}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    termino: e.target.value,
                  }))
                }
              />
            </FormControl>
          </Stack>
          <Stack direction="row" spacing={1} justifyContent="flex-end" mt={4}>
            <Button onClick={handleClose} color="inherit">
              Cancelar
            </Button>
            <Button
              onClick={onApply}
              variant="contained"
              sx={{
                backgroundColor: "primary.main",
                "&:hover": { backgroundColor: "primary.main" },
              }}>
              Aplicar Filtros
            </Button>
          </Stack>
          .replace('public/', '')
        </CardContent>
      </Card>
    </Modal>
  );
};

const OrdenModal = ({ open, handleClose, draft, setDraft, onApply }) => {
  return (
    <Modal open={open} onClose={handleClose}>
      <Card sx={modalStyle}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Ordenar por
          </Typography>

          <FormControl component="fieldset" fullWidth>
            <RadioGroup
              aria-label="sort-by"
              name="sort-by"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}>
              {Object.keys(ordenamientos).map((ord, i) => (
                <FormControlLabel
                  key={`ord-${i}`}
                  value={ord}
                  control={<Radio />}
                  label={ordenamientos[ord].label}
                />
              ))}
            </RadioGroup>
          </FormControl>

          <Stack direction="row" spacing={1} justifyContent="flex-end" mt={4}>
            <Button onClick={handleClose} color="inherit">
              Cancelar
            </Button>
            <Button
              onClick={onApply}
              variant="contained"
              sx={{
                backgroundColor: "primary.main",
                "&:hover": { backgroundColor: "primary.main" },
              }}>
              Aplicar Orden
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Modal>
  );
};
