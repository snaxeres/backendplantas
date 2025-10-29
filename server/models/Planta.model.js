import mongoose from 'mongoose';

const plantaSchema = new mongoose.Schema({
  nombre_comun: {
    type: String,
    required: [true, 'El nombre común es requerido'],
    index: true
  },
  nombre_cientifico: {
    type: String,
    required: [true, 'El nombre científico es requerido'],
    index: true
  },
  familia: {
    type: String,
    required: false
  },
  categoria: {
    type: String,
    required: true,
    enum: ['Árboles', 'Arbustos', 'Flores', 'Cactus', 'Hierbas', 'Plantas Acuáticas']
  },
  descripcion: {
    type: String,
    required: false
  },
  ubicacion: [{
    type: String
  }],
  beneficios: [{
    type: String
  }],
  meses_plantacion: [{
    type: Number,
    min: 1,
    max: 12
  }],
  meses_poda: [{
    type: Number,
    min: 1,
    max: 12
  }],
  imagen_url: {
    type: String
  },
  requisitos_sol: {
    type: String,
    enum: ['Pleno sol', 'Media sombra', 'Sombra'],
    required: true
  },
  requisitos_riego: {
    type: String,
    enum: ['Bajo', 'Moderado', 'Alto'],
    required: true
  },
  altura_maxima: {
    type: Number
  },
  clima_recomendado: [{
    type: String
  }]
}, {
  timestamps: true
});

// Crear índices para búsqueda de texto
plantaSchema.index({ 
  nombre_comun: 'text', 
  nombre_cientifico: 'text' 
});

const Planta = mongoose.model('Planta', plantaSchema);

export default Planta;