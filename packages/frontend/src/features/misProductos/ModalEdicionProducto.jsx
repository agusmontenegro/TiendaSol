import React, { useState } from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button, 
  TextField, 
  Box, 
  Stack, 
  FormControlLabel, 
  Checkbox,
  Typography,
  FormGroup,
  Divider,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useCategorias } from '../../hooks/useCategorias';
import { useAuth } from '../../context/AuthContext';
import { actualizarProducto } from '../../service/productos';


const ModalEdicionProducto = ({ open, onClose, producto, onSave }) => {
    const {data: categorias} = useCategorias();
    const {user,token} = useAuth(); 

    const initialProductCategoryIds = producto.categorias 
        ? producto.categorias.map(c => c._id || c) 
        : []; 

    const [editedProduct, setEditedProduct] = useState({
        ...producto,
        categorias: initialProductCategoryIds, 
    });
    const [newImageFiles, setNewImageFiles] = useState([]);
    const [errors, setErrors] = useState({}); 

    const validate = () => {
        const tempErrors = {};
        let isValid = true;
        
        // 1. Validación: Título es obligatorio y no puede ser solo números
        const tituloValue = editedProduct.titulo ? editedProduct.titulo.trim() : '';
        if (tituloValue === '') {
            tempErrors.titulo = "El título es obligatorio.";
            isValid = false;
        } else if (/^\d+$/.test(tituloValue)) { // Regex: verifica si contiene solo dígitos
            tempErrors.titulo = "El título no puede contener solo números.";
            isValid = false;
        }

        // 2. Validación: Precio debe ser un número positivo (y no contener letras)
        const precioValue = editedProduct.precio;
        // La validación NaN y isFinite captura si se ingresaron letras o si el campo está vacío
        if (isNaN(precioValue) || !isFinite(precioValue) || Number(precioValue) <= 0) {
            tempErrors.precio = "Debe ser un precio válido y positivo (solo números).";
            isValid = false;
        }

        // 3. Validación: Stock debe ser un número entero no negativo (y no contener letras)
        const stockValue = Number(editedProduct.stock);
        if (isNaN(stockValue) || !Number.isInteger(stockValue) || stockValue < 0) {
            tempErrors.stock = "El stock debe ser un número entero no negativo (solo números).";
            isValid = false;
        }
        
        // 4. Validación: Debe seleccionar al menos una categoría
        if (editedProduct.categorias.length === 0) {
            tempErrors.categorias = "Debes seleccionar al menos una categoría.";
            isValid = false;
        }

        // 5. Validación Adicional: Descripción debe tener un mínimo (ej. 10 caracteres)
        if (editedProduct.descripcion && editedProduct.descripcion.trim().length < 10) {
            tempErrors.descripcion = "La descripción debe tener al menos 10 caracteres.";
            isValid = false;
        }

        setErrors(tempErrors);
        return isValid;
    };


    const handleChange = (e) => {
      const { name, value, type, checked } = e.target;
      setEditedProduct(prev => ({
          ...prev,
          [name]: type === 'checkbox' ? checked : value,
      }));
      setErrors(prev => ({ ...prev, [name]: null }));
    };

    const handleCategoryChange = (event) => {
      const { value, checked } = event.target;
      setEditedProduct(prev => {
          const newCategories = checked
              ? [...prev.categorias, value]
              : prev.categorias.filter((c) => c !== value);
          
          setErrors(prev => ({ ...prev, categorias: null }));
          return { ...prev, categorias: newCategories };
      });
    };

    const handleFileChange = (e) => {
      setNewImageFiles(Array.from(e.target.files));
      console.log(newImageFiles) 
    };
    
    const handleSave = async() => {
      if (!validate()) {
          return;
      }
      
      const formDataParaAxios = new FormData();

      formDataParaAxios.append('titulo', editedProduct.titulo);
      formDataParaAxios.append('descripcion', editedProduct.descripcion || '');
      formDataParaAxios.append('precio', editedProduct.precio);
      formDataParaAxios.append('stock', editedProduct.stock);
      formDataParaAxios.append('activo', editedProduct.activo ? 'true' : 'false');
      
      if (newImageFiles.length > 0) {
          newImageFiles.forEach((file) => {
              formDataParaAxios.append('fotos', file); 
          });
      }
      
      editedProduct.categorias.forEach((catId) => {
          formDataParaAxios.append('categorias[]', catId); 
      });

      onSave(formDataParaAxios, producto._i d); 
      onClose();
    };

    return (
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>
          Editar Producto: {producto.titulo}
        </DialogTitle>
        
        <DialogContent dividers>
          <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>

            {/* Campo Título con Validación */}
            <TextField
              label="Título"
              name="titulo"
              value={editedProduct.titulo}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.titulo}
              helperText={errors.titulo}
            />
            
            {/* Campo Descripción con Validación */}
            <TextField
              label="Descripción"
              name="descripcion"
              value={editedProduct.descripcion || ''}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              error={!!errors.descripcion}
              helperText={errors.descripcion || "Mínimo 10 caracteres."}
            />
            
            <Stack direction="row" spacing={2}>
              {/* Campo Precio con Validación */}
              <TextField
                  label={`Precio (${editedProduct.moneda})`}
                  name="precio"
                  type="number"
                  value={editedProduct.precio}
                  onChange={handleChange}
                  sx={{ flex: 1 }}
                  required
                  error={!!errors.precio}
                  helperText={errors.precio}
              />
              {/* Campo Stock con Validación */}
              <TextField
                  label="Stock Disponible"
                  name="stock"
                  type="number"
                  value={editedProduct.stock}
                  onChange={handleChange}
                  sx={{ flex: 1 }}
                  required
                  error={!!errors.stock}
                  helperText={errors.stock}
              />
            </Stack>

            {/* Gestión de Categorías con Validación */}
            <Typography variant="subtitle1" sx={{ mt: 1 }}>
              Categorías
              {!!errors.categorias && (
                  <Typography color="error" variant="caption" sx={{ ml: 1 }}>
                      ({errors.categorias})
                  </Typography>
              )}
            </Typography>
            <FormGroup row>
                {categorias && categorias.map((cat) => (
                    <FormControlLabel
                        key={cat._id}
                        control={
                            <Checkbox
                                checked={editedProduct.categorias.includes(cat._id)}
                                onChange={handleCategoryChange}
                                value={cat._id}
                            />
                        }
                        label={cat.nombre}
                    />
                ))}
            </FormGroup>
            
            <Divider />

            {/* Subida de Múltiples Imágenes */}
            <Typography variant="subtitle1" sx={{ mt: 1 }}>
              Actualizar Imágenes
            </Typography>
            <Button
                variant="outlined"
                component="label"
                startIcon={<CloudUploadIcon />}
            >
                {newImageFiles.length > 0 ? `${newImageFiles.length} archivo(s) seleccionado(s)` : 'Seleccionar Nuevas Fotos'}
                <input
                    type="file"
                    hidden
                    name="fotos" 
                    accept="image/*"
                    onChange={handleFileChange}
                    multiple 
                />
            </Button>
            
            {/* Campo Activo */}
            <FormControlLabel
                control={
                    <Checkbox
                        checked={editedProduct.activo}
                        onChange={handleChange}
                        name="activo"
                    />
                }
                label="Activo (Mostrar en la tienda)"
            />

          </Box>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={onClose}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSave} 
            color="primary" 
            variant="contained" 
            startIcon={<SaveIcon />}
          >
            Guardar Cambios
          </Button>
        </DialogActions>
      </Dialog>
    );
  };
  
  export default ModalEdicionProducto;