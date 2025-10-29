import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import Planta from '../models/Planta.model.js';


dotenv.config({ path: './.env' });

const plantas = [
  {
    nombre_comun: 'Ceibo',
    nombre_cientifico: 'Erythrina crista-galli',
    familia: 'Fabaceae',
    categoria: 'Árboles',
    descripcion: 'Árbol nacional de Argentina y Uruguay. Se caracteriza por sus hermosas flores rojas y su capacidad de adaptación a terrenos húmedos.',
    ubicacion: ['Buenos Aires', 'Entre Ríos', 'Santa Fe'],
    beneficios: ['Ornamental', 'Medicinal', 'Sombra'],
    meses_plantacion: [3, 4, 5],
    meses_poda: [7, 8],
    imagen_url: 'https://picsum.photos/seed/ceibo/600/400',
    requisitos_sol: 'Pleno sol',
    requisitos_riego: 'Moderado',
    altura_maxima: 10,
    clima_recomendado: ['Templado', 'Subtropical']
  },
  {
    nombre_comun: 'Jacarandá',
    nombre_cientifico: 'Jacaranda mimosifolia',
    familia: 'Bignoniaceae',
    categoria: 'Árboles',
    descripcion: 'Árbol de gran porte con espectacular floración violácea. Muy común en calles y parques urbanos.',
    ubicacion: ['Buenos Aires', 'Córdoba', 'Tucumán'],
    beneficios: ['Ornamental', 'Sombra'],
    meses_plantacion: [9, 10],
    meses_poda: [5, 6],
    imagen_url: 'https://picsum.photos/seed/jacaranda/600/400',
    requisitos_sol: 'Pleno sol',
    requisitos_riego: 'Moderado',
    altura_maxima: 15,
    clima_recomendado: ['Templado']
  }
];

// Función para generar plantas aleatorias adicionales
const generarPlantasAdicionales = (cantidad) => {
  const categorias = ['Árboles', 'Arbustos', 'Flores', 'Cactus', 'Hierbas', 'Plantas Acuáticas'];
  const reqSol = ['Pleno sol', 'Media sombra', 'Sombra'];
  const reqRiego = ['Bajo', 'Moderado', 'Alto'];
  const provincias = [
    'Buenos Aires', 'Córdoba', 'Santa Fe', 'Mendoza', 'Tucumán', 
    'Entre Ríos', 'Salta', 'Chaco', 'Corrientes', 'Santiago del Estero'
  ];
  const climas = ['Templado', 'Subtropical', 'Árido', 'Frío', 'Tropical'];

  const plantasGeneradas = [];

  for (let i = 1; i <= cantidad; i++) {
    const planta = {
      nombre_comun: "Planta Ejemplo " + i,
      nombre_cientifico: "Exemplaris plantae " + i,
      familia: "Familia Ejemplo " + (Math.floor(i/10) + 1),
      categoria: categorias[Math.floor(Math.random() * categorias.length)],
      descripcion: "Descripción de ejemplo para la planta " + i + ". Esta es una planta nativa de Argentina.",
      ubicacion: [provincias[Math.floor(Math.random() * provincias.length)]],
      beneficios: ['Ornamental'],
      meses_plantacion: [Math.floor(Math.random() * 12) + 1],
      meses_poda: [Math.floor(Math.random() * 12) + 1],
      imagen_url: "https://picsum.photos/seed/planta" + i + "/600/400",
      requisitos_sol: reqSol[Math.floor(Math.random() * reqSol.length)],
      requisitos_riego: reqRiego[Math.floor(Math.random() * reqRiego.length)],
      altura_maxima: Math.random() * 10,
      clima_recomendado: [climas[Math.floor(Math.random() * climas.length)]]
    };
    plantasGeneradas.push(planta);
  }

  return plantasGeneradas;
};

const seedDB = async () => {
  try {
    await connectDB();
    
    // Limpiar la base de datos
    await Planta.deleteMany({});
    console.log('Base de datos limpiada');

    // Calcular cuántas plantas adicionales necesitamos
    const plantasAdicionales = generarPlantasAdicionales(98); // 98 + 2 plantas predefinidas = 100
    const todasLasPlantas = [...plantas, ...plantasAdicionales];

    // Insertar todas las plantas
    await Planta.insertMany(todasLasPlantas);
    console.log('Base de datos poblada con éxito');

    process.exit(0);
  } catch (error) {
    console.error('Error al poblar la base de datos:', error);
    process.exit(1);
  }
};

seedDB();