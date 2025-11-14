import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Tabs, 
  Tab, 
  Paper, 
  Container 
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

// Importar el formulario de alta de producto (debe estar en el mismo directorio o importado correctamente)
import FormularioNuevoProducto from './FormularioNuevoProducto'; 
import GestionProductos from './GestionProductos';
import MisVentasActivas from './misVentasActivas';

// --- Componente auxiliar para el contenido de la pestaña ---
const TabPanel = (props) => {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

// --- Componente Principal ---
export default function PanelVendedor() {
  const [activeTab, setActiveTab] = useState(0);

  const handleChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Panel de Control del Vendedor
      </Typography>

      <Paper elevation={3} sx={{ width: '100%', mb: 2 }}>
        <Tabs 
          value={activeTab} 
          onChange={handleChange} 
          aria-label="Navegación del panel de vendedor"
          variant="fullWidth" 
        >
          <Tab 
            icon={<AddCircleOutlineIcon />} 
            label="1. Dar de Alta Producto" 
            id="tab-0" 
            aria-controls="tabpanel-0" 
          />
          <Tab 
            icon={<InventoryIcon />} 
            label="2. Gestionar Mis Productos" 
            id="tab-1" 
            aria-controls="tabpanel-1" 
          />
          <Tab 
            icon={<ShoppingCartIcon />} 
            label="3. Mis Ventas Activas" 
            id="tab-2" 
            aria-controls="tabpanel-2" 
          />
        </Tabs>
      </Paper>

      <TabPanel value={activeTab} index={0}>
        <FormularioNuevoProducto />
      </TabPanel>

      <TabPanel value={activeTab} index={1}>
        <GestionProductos/>
      </TabPanel>

      <TabPanel value={activeTab} index={2}>
        <MisVentasActivas/>
      </TabPanel>
    </Container>
  );
}