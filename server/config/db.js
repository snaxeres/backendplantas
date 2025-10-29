import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config(); // 💡 Asegura que las variables estén disponibles aquí también

export const connectDB = async () => {
  try {
     const uri = process.env.MONGO_URL;

    if (!uri) {
      throw new Error('❌ Variable MONGO_URL no encontrada en .env');
    }

    const conn = await mongoose.connect(uri, {
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB conectado en: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error al conectar con MongoDB: ${error.message}`);
    process.exit(1);
  }
};
