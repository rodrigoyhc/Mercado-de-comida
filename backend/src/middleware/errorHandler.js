export function errorHandler(err, _req, res, _next) {
    console.error(err);

    if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ message: 'La imagen supera el límite de 5 MB.' });
    }
    if (err.message?.includes('Formato no permitido')) {
        return res.status(400).json({ message: err.message });
    }

    const status = err.status || 500;
    res.status(status).json({
        message: err.message || 'Error interno',
    });
}