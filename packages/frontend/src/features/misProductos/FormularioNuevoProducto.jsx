import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  MenuItem, 
  Select, 
  InputLabel, 
  FormControl,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Stack,
  Paper 
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useCategorias } from '../../hooks/useCategorias';
import { crearProducto } from '../../service/productos';
import { useAuth } from '../../context/AuthContext';

const MONEDAS_DISPONIBLES = ['peso_arg', 'dolar_usa', 'real'];

const initialFormState = {
    titulo: '',
    descripcion: '',
    precio: 0,
    moneda: 'ARS',
    stock: 1,
    categorias: [], 
    fotos: null, 
};

export default function FormularioNuevoProducto() {
    const {data} = useCategorias()
    const {user,token} = useAuth()
    const CATEGORIAS = data
    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
        setErrors(prev => ({ ...prev, [name]: null }));
    };

    const handleCategoryChange = (event) => {
        const { value, checked } = event.target;
        setFormData(prev => {
            const newCategories = checked
                ? [...prev.categorias, value]
                : prev.categorias.filter((c) => c !== value);
            return { ...prev, categorias: newCategories };
        });
    };

    const handleFileChange = (e) => {
        setFormData(prev => ({ ...prev, fotos: e.target.files[0] }));
    };

    const validateForm = () => {
        const tempErrors = {};
        let isValid = true;

        if (!formData.titulo.trim()) {
            tempErrors.titulo = "El título es obligatorio.";
            isValid = false;
        }
        if (formData.precio <= 0) {
            tempErrors.precio = "El precio debe ser mayor a cero.";
            isValid = false;
        }
        if (formData.stock < 0 || !Number.isInteger(Number(formData.stock))) {
            tempErrors.stock = "El stock debe ser un número entero no negativo.";
            isValid = false;
        }
        if (formData.categorias.length === 0) {
             tempErrors.categorias = "Selecciona al menos una categoría.";
             isValid = false;
        }

        setErrors(tempErrors);
        return isValid;
    };

 const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
        return;
    }

    const formDataParaAxios = new FormData();

    formDataParaAxios.append('titulo', formData.titulo);
    formDataParaAxios.append('descripcion', formData.descripcion);
    formDataParaAxios.append('precio', formData.precio);
    formDataParaAxios.append('moneda', formData.moneda);
    formDataParaAxios.append('stock', formData.stock);
    formDataParaAxios.append('activo', formData.activo ? 'true' : 'false');


    if (formData.fotos) {
        formDataParaAxios.append('fotos', formData.fotos);
    }
    
    formData.categorias.forEach((catId) => {
        formDataParaAxios.append('categorias[]', catId); 
    });

    try {
        await crearProducto(formDataParaAxios, token); 
        console.log("Producto creado exitosamente.");
        setFormData(initialFormState); 
    } catch (error) {
        console.error("Fallo al crear el producto.", error);
    }
};

    return (
        <Paper elevation={1} sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
                Alta de Nuevo Producto
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
                
                <TextField
                    label="Título del Producto"
                    name="titulo"
                    value={formData.titulo}
                    onChange={handleChange}
                    fullWidth
                    required
                    error={!!errors.titulo}
                    helperText={errors.titulo}
                />
                <TextField
                    label="Descripción detallada"
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleChange}
                    fullWidth
                    multiline
                    rows={4}
                    required
                />

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                    <TextField
                        label="Precio"
                        name="precio"
                        type="number"
                        value={formData.precio}
                        onChange={handleChange}
                        required
                        sx={{ width: { sm: '40%' } }}
                        error={!!errors.precio}
                        helperText={errors.precio}
                    />
                    <FormControl required sx={{ width: { sm: '60%' } }}>
                        <InputLabel>Moneda</InputLabel>
                        <Select
                            label="Moneda"
                            name="moneda"
                            value={formData.moneda}
                            onChange={handleChange}
                        >
                            {MONEDAS_DISPONIBLES.map((moneda) => (
                                <MenuItem key={moneda} value={moneda}>{moneda}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Stack>
                
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                    <TextField
                        label="Stock Disponible"
                        name="stock"
                        type="number"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                        sx={{ width: '50%' }}
                        error={!!errors.stock}
                        helperText={errors.stock}
                    />

                    <FormGroup sx={{ width: '50%', justifyContent: 'center' }}>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={formData.activo}
                                    onChange={handleChange}
                                    name="activo"
                                />
                            }
                            label="Activo (Visible en tienda)"
                        />
                    </FormGroup>
                </Stack>


                <Typography variant="subtitle1" component="label" sx={{ mt: 2, mb: -1 }}>
                    Categorías Asociadas (Múltiple)
                </Typography>
                <FormGroup row>
                    {CATEGORIAS.map((cat) => (
                        <FormControlLabel
                            key={cat._id}
                            control={
                                <Checkbox
                                    checked={formData.categorias.includes(cat._id)}
                                    onChange={handleCategoryChange}
                                    value={cat._id}
                                />
                            }
                            label={cat.nombre}
                        />
                    ))}
                    {!!errors.categorias && (
                        <Typography color="error" variant="caption" sx={{ ml: 1 }}>{errors.categorias}</Typography>
                    )}
                </FormGroup>
                

                <Typography variant="subtitle1" sx={{ mt: 2 }}>
                    Cargar Imágenes del Producto
                </Typography>
                <Button
                    variant="outlined"
                    component="label"
                    startIcon={<CloudUploadIcon />}
                >
                    Seleccionar Archivo
                    <input
                        type="file"
                        hidden
                        name="fotos"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                </Button>
                {formData.fotos && (
                    <Typography variant="body2">Archivo seleccionado: {formData.fotos.name}</Typography>
                )}


                <Button 
                    type="submit" 
                    variant="contained" 
                    color="primary" 
                    endIcon={<SendIcon />}
                    sx={{ mt: 4, py: 1.5 }}
                >
                    Dar de Alta Producto
                </Button>

            </Box>
        </Paper>
    );
}