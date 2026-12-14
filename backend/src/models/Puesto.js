import mongoose from 'mongoose';

export const ZONAS = ['Torreón', 'Gómez Palacio', 'Lerdo', 'Matamoros', 'San Pedro', 'Viesca', 'Saltillo'];
export const TIPOS = ['Tacos y Antojitos', 'Desayunos y Almuerzos', 'Parrilla y Cortes', 'Mariscos', 'Botanas y Snacks', 'Postres y Nieves', 'Bebidas y Aguas Frescas'];
const puestoSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: true,
            trim: true,
        },
        platilloTipico: {
            type: String,
            required: true,
            trim: true,
        },
        zona: {
            type: String,
            required: true,
            enum: {
                values: ZONAS,
                message: 'Zona inválida',
            },
        },
        tipo: {
            type: String,
            required: true,
            enum: {
                values: TIPOS,
                message: 'Tipo inválido',
            },
        },
        horario: {
            type: String,
            trim: true,
            default: '',
        },
        descripcion: {
            type: String,
            required: true,
            trim: true,
        },
        imagenUrl: {
            type: String,
            trim: true,
            default: '',
        },
        creadoPor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model('Puesto', puestoSchema);