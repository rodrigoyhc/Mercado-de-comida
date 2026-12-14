const ZONAS = ['Torreón', 'Gómez Palacio', 'Lerdo', 'Matamoros', 'San Pedro', 'Viesca', 'Saltillo'];
const TIPOS = ['Tacos y Antojitos', 'Desayunos y Almuerzos', 'Parrilla y Cortes', 'Mariscos', 'Botanas y Snacks', 'Postres y Nieves', 'Bebidas y Aguas Frescas'];

export function validarPuesto(req, res, next) {
    const { nombre, platilloTipico, zona, tipo, descripcion } = req.body;

    if (!nombre || !platilloTipico || !zona || !tipo || !descripcion) {
        return res.status(400).json({
            message: 'Los campos nombre, platilloTipico, zona, tipo y descripcion son obligatorios',
        });
    }

    if (!ZONAS.includes(zona)) {
        return res.status(400).json({
            message: `Zona inválida. Valores permitidos: ${ZONAS.join(', ')}`,
        });
    }

    if (!TIPOS.includes(tipo)) {
        return res.status(400).json({
            message: `Tipo inválido. Valores permitidos: ${TIPOS.join(', ')}`,
        });
    }

    next();
}