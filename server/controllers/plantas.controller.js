import plantasService from '../services/plantas.service.js';

class PlantasController {
  async getAllPlantas(req, res) {
    try {
      const result = await plantasService.getAllPlantas(req.query);
      const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}`;
      
      res.json({
        status: 'success',
        payload: result.plantas,
        totalPages: result.totalPages,
        prevPage: result.page > 1 ? result.page - 1 : null,
        nextPage: result.page < result.totalPages ? result.page + 1 : null,
        page: result.page,
        hasPrevPage: result.page > 1,
        hasNextPage: result.page < result.totalPages,
        prevLink: result.page > 1 ? `${baseUrl}?page=${result.page - 1}&limit=${result.limit}` : null,
        nextLink: result.page < result.totalPages ? `${baseUrl}?page=${result.page + 1}&limit=${result.limit}` : null
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  async getPlantaById(req, res) {
    try {
      const planta = await plantasService.getPlantaById(req.params.id);
      res.json({
        status: 'success',
        payload: planta
      });
    } catch (error) {
      res.status(404).json({
        status: 'error',
        message: error.message
      });
    }
  }

  async getPlantasByCategoria(req, res) {
    try {
      const plantas = await plantasService.getPlantasByCategoria(req.params.categoria);
      res.json({
        status: 'success',
        payload: plantas
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  async searchPlantas(req, res) {
    try {
      const plantas = await plantasService.searchPlantas(req.query.q);
      res.json({
        status: 'success',
        payload: plantas
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  async createPlanta(req, res) {
    try {
      const planta = await plantasService.createPlanta(req.body);
      res.status(201).json({
        status: 'success',
        payload: planta
      });
    } catch (error) {
      res.status(400).json({
        status: 'error',
        message: error.message
      });
    }
  }

  async updatePlanta(req, res) {
    try {
      const planta = await plantasService.updatePlanta(req.params.id, req.body);
      res.json({
        status: 'success',
        payload: planta
      });
    } catch (error) {
      res.status(404).json({
        status: 'error',
        message: error.message
      });
    }
  }

  async deletePlanta(req, res) {
    try {
      await plantasService.deletePlanta(req.params.id);
      res.json({
        status: 'success',
        payload: null
      });
    } catch (error) {
      res.status(404).json({
        status: 'error',
        message: error.message
      });
    }
  }

  async getCategorias(req, res) {
    try {
      const categorias = await plantasService.getCategorias();
      res.json({
        status: 'success',
        payload: categorias
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new PlantasController();