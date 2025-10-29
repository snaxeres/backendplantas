import Joi from 'joi';

const plantaSchema = Joi.object({
  nombre_comun: Joi.string().required(),
  nombre_cientifico: Joi.string().required(),
  familia: Joi.string(),
  categoria: Joi.string().valid('Árboles', 'Arbustos', 'Flores', 'Cactus', 'Hierbas', 'Plantas Acuáticas').required(),
  descripcion: Joi.string(),
  ubicacion: Joi.array().items(Joi.string()),
  beneficios: Joi.array().items(Joi.string()),
  meses_plantacion: Joi.array().items(Joi.number().min(1).max(12)),
  meses_poda: Joi.array().items(Joi.number().min(1).max(12)),
  imagen_url: Joi.string().uri(),
  requisitos_sol: Joi.string().valid('Pleno sol', 'Media sombra', 'Sombra').required(),
  requisitos_riego: Joi.string().valid('Bajo', 'Moderado', 'Alto').required(),
  altura_maxima: Joi.number(),
  clima_recomendado: Joi.array().items(Joi.string())
});

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      return res.status(400).json({
        status: 'error',
        message: error.details[0].message,
        code: 'VALIDATION_ERROR'
      });
    }
    next();
  };
};

export const validatePlanta = validateRequest(plantaSchema);
export default validateRequest;