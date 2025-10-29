import request from 'supertest';
import mongoose from 'mongoose';
import { jest } from '@jest/globals';
import app from '../app.js';

describe('Plantas API', () => {
  beforeAll(async () => {
    // Conectar a una base de datos de prueba
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost/enciclopedia-plantas-test');
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  describe('GET /api/plantas', () => {
    it('debería retornar status 200 y campo status success', async () => {
      const res = await request(app).get('/api/plantas');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('success');
    });
  });

  describe('POST /api/plantas', () => {
    it('debería crear una planta y retornar 201', async () => {
      const plantaData = {
        nombre_comun: 'Ceibo Test',
        nombre_cientifico: 'Erythrina crista-galli Test',
        categoria: 'Árboles',
        requisitos_sol: 'Pleno sol',
        requisitos_riego: 'Moderado'
      };

      const res = await request(app)
        .post('/api/plantas')
        .send(plantaData);

      expect(res.status).toBe(201);
      expect(res.body.status).toBe('success');
      expect(res.body.payload).toHaveProperty('_id');
    });
  });

  describe('GET /api/plantas/:id', () => {
    it('debería retornar 200 para un id existente', async () => {
      // Primero creamos una planta para obtener un ID válido
      const plantaData = {
        nombre_comun: 'Ceibo Test Get',
        nombre_cientifico: 'Erythrina crista-galli Test Get',
        categoria: 'Árboles',
        requisitos_sol: 'Pleno sol',
        requisitos_riego: 'Moderado'
      };

      const createRes = await request(app)
        .post('/api/plantas')
        .send(plantaData);

      const plantaId = createRes.body.payload._id;

      const res = await request(app).get(`/api/plantas/${plantaId}`);
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('success');
    });
  });
});