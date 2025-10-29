# Enciclopedia de Plantas Argentina - Backend API

API REST para gestionar una enciclopedia de plantas nativas y cultivadas en Argentina.

## Tecnologías

- Node.js
- Express
- MongoDB (Mongoose)
- Jest + Supertest (testing)
- Docker

## Requisitos

- Node.js 20+
- MongoDB
- Docker (opcional)

## Instalación

1. Clonar el repositorio
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Copiar el archivo de ejemplo de variables de entorno:
   ```bash
   cp .env.example .env
   ```
4. Editar `.env` con tus credenciales de MongoDB y otras configuraciones
5. Cargar datos de prueba (opcional):
   ```bash
   npm run seed
   ```

## Desarrollo

```bash
npm run dev
```

## Pruebas

```bash
npm test
```

## Producción

```bash
# Construir imagen Docker
docker build -t enciclopedia-plantas-backend -f docker/Dockerfile .

# Ejecutar contenedor
docker run -p 4000:4000 enciclopedia-plantas-backend
```

## API Endpoints

### Plantas

- `GET /api/plantas` - Listar plantas (con filtros)
  - Query params: categoria, ubicacion, requisitos_sol, requisitos_riego, clima, page, limit, sort
- `GET /api/plantas/:id` - Obtener planta por ID
- `GET /api/plantas/categorias/:categoria` - Listar plantas por categoría
- `GET /api/plantas/buscar?q=...` - Buscar plantas
- `POST /api/plantas` - Crear planta
- `PUT /api/plantas/:id` - Actualizar planta
- `DELETE /api/plantas/:id` - Eliminar planta
- `GET /api/categorias` - Listar categorías disponibles

## Licencia

ISC