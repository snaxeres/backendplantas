import Planta from '../models/Planta.model.js';
import APIFeatures from '../utils/apiFeatures.js';

class PlantasService {
  async getAllPlantas(queryString) {
    const features = new APIFeatures(Planta.find(), queryString)
      .filter()
      .sort()
      .limitFields()
      .paginate()
      .search();

    const plantas = await features.query;
    const total = await Planta.countDocuments(features.query.getQuery());
    const totalPages = Math.ceil(total / features.limit);

    return {
      plantas,
      page: features.page,
      limit: features.limit,
      totalPages,
      total
    };
  }

  async getPlantaById(id) {
    const planta = await Planta.findById(id);
    if (!planta) {
      throw new Error('Planta no encontrada');
    }
    return planta;
  }

  async getPlantasByCategoria(categoria) {
    return await Planta.find({ categoria });
  }

  async searchPlantas(query) {
    return await Planta.find({
      $text: {
        $search: query
      }
    });
  }

  async createPlanta(plantaData) {
    const planta = await Planta.create(plantaData);
    return planta;
  }

  async updatePlanta(id, plantaData) {
    const planta = await Planta.findByIdAndUpdate(id, plantaData, {
      new: true,
      runValidators: true
    });
    if (!planta) {
      throw new Error('Planta no encontrada');
    }
    return planta;
  }

  async deletePlanta(id) {
    const planta = await Planta.findByIdAndDelete(id);
    if (!planta) {
      throw new Error('Planta no encontrada');
    }
    return planta;
  }

  async getCategorias() {
    return Planta.schema.path('categoria').enumValues;
  }
}

export default new PlantasService();