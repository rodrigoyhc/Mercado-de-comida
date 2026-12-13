import Puesto from '../models/Puesto.js';

export function subirImagenLocalPuesto(req, res) {
    if (!req.file) {
        return res.status(400).json({ message: 'No se envió ninguna imagen.' });
    }

    const relativeUrl = `/uploads/puestos/${req.file.filename}`;
    const publicUrl = `${req.protocol}://${req.get('host')}${relativeUrl}`;

    return res.status(201).json({
        url: relativeUrl,
        publicUrl,
        originalName: req.file.originalname,
        size: req.file.size,
    });
}

export async function listar(req, res, next) {
    try{
        const filtro = {};

        if (req.query.zona) {
            filtro.zona = req.query.zona;
        }

        if (req.query.tipo) {
            filtro.tipo = req.query.tipo;
        }

        if (req.query.search) {
            const regex = new RegExp(req.query.search, 'i');
            filtro.$or = [
                { nombre: regex },
                { platilloTipico: regex },
            ];
        }

        const data = await Puesto.find(filtro).sort({ createdAt: -1 });
        res.json( data );
    }catch (err) {
        next(err);
    }
}

export async function obtenerPorId(req, res, next) {
    try {
        const item = await Puesto.findById(req.params.id);
        if (!item) {
            return res.status(404).json({ message: 'Puesto no encontrado' });
        }
        res.json( item );
    } catch (err) {
        if (err.name === 'CastError') {
            return res.status(404).json({ message: 'Puesto no encontrado' });
        }
        next(err);
    }
}

export async function crear(req, res, next) {
    try {
        const item = await Puesto.create({
            ...req.body,
            creadoPor: req.user.id,
        });
        res.status(201).json( item );
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: err.message });
        }
        next(err);
    }
}

export async function actualizar(req, res, next) {
    try {
        const item = await Puesto.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!item) {
            return res.status(404).json({ message: 'Puesto no encontrado' });
        }
        res.json( item );
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: err.message });
        }
        if (err.name === 'CastError') {
            return res.status(404).json({ message: 'Puesto no encontrado' });
        }
        next(err);
    }
}

export async function eliminar(req, res, next) {
    try {
        const item = await Puesto.findByIdAndDelete(req.params.id);
        if (!item) {
            return res.status(404).json({ message: 'Puesto no encontrado' });
        }
        res.json({ mensaje: 'Puesto eliminado' });
    } catch (err) {
        if (err.name === 'CastError') {
            return res.status(404).json({ message: 'Puesto no encontrado' });
        }
        next(err);
    }
}