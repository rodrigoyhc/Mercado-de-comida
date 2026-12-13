import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const PORT = process.env.PORT || 3000;

async function start() {
    if (!process.env.MONGODB_URI) {
        throw new Error('Falta MONGO_URI en .env');
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Conectado a MongoDB');

    app.listen(PORT, () => {
        console.log(`Servidor QUESTA corriendo en http://localhost:${PORT}`);
        console.log(`Swagger disponible en http://localhost:${PORT}/api-docs`);
    });
}

start().catch((err) => {
    console.error('Error al iniciar el servidor:', err.message);
    process.exit(1);
});