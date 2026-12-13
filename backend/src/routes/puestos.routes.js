import { Router } from 'express';
import { uploadImagenPuesto } from '../middleware/upload.middleware.js';
import {
    listar,
    obtenerPorId,
    crear,
    actualizar,
    eliminar,
    subirImagenLocalPuesto,
} from '../controllers/puestos.controller.js';
import { verificarToken, esAdmin } from '../middleware/auth.middleware.js';
import { validarPuesto } from '../middleware/validarPuesto.js';

const router = Router();

router.post(
    '/imagen/local',
    verificarToken,
    uploadImagenPuesto.single('imagen'),
    subirImagenLocalPuesto
);

router.get('/', listar);
router.post(
    '/imagen/local',
    verificarToken,
    uploadImagenPuesto.single('imagen'),
    subirImagenLocalPuesto
);
router.get('/:id', obtenerPorId);
router.post('/', verificarToken, validarPuesto, crear);
router.put('/:id', verificarToken, esAdmin, validarPuesto, actualizar);
router.delete('/:id', verificarToken, esAdmin, eliminar);

export default router;