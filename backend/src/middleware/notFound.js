export function notFound(_req, res){
    res.status(404).json({message: 'Ruta no encontrada'});
}