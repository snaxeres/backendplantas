import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import app from './app.js';

// Cargar variables de entorno
dotenv.config();

// Conectar a la base de datos
connectDB();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT} en modo ${process.env.NODE_ENV}`);
});