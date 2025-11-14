import multer from 'multer';
import path from 'path';
import fs from 'fs'; 

const destinationPath = 'public/uploads/productos/';

// Crear el directorio si no existe (al iniciar la aplicación)
if (!fs.existsSync(destinationPath)) {
    // El flag { recursive: true } es importante para crear directorios anidados
    fs.mkdirSync(destinationPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/productos/'); 
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

export const upload = multer({ 
  storage: storage,
  limits: { fileSize: 15 * 1024 * 1024 } 
});