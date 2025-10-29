import express from 'express';
import plantasController from '../controllers/plantas.controller.js';
import validateObjectId from '../middleware/validateObjectId.js';
import { validatePlanta } from '../middleware/validateRequest.js';

const router = express.Router();

router.get('/', plantasController.getAllPlantas);
router.get('/categorias', plantasController.getCategorias);
router.get('/categorias/:categoria', plantasController.getPlantasByCategoria);
router.get('/buscar', plantasController.searchPlantas);
router.get('/:id', validateObjectId, plantasController.getPlantaById);
router.post('/', validatePlanta, plantasController.createPlanta);
router.put('/:id', [validateObjectId, validatePlanta], plantasController.updatePlanta);
router.delete('/:id', validateObjectId, plantasController.deletePlanta);

export default router;