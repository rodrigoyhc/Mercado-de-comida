import { Router } from 'express';
import {
    listar,
    obtenerPorId,
    crear,
    actualizar,
    eliminar,
} from '../controllers/puestos.controller.js';
import { verificarToken, esAdmin } from '../middleware/auth.middleware.js';
import { validarPuesto } from '../middleware/validarPuesto.js';

const router = Router();

router.get('/', listar);
router.get('/:id', obtenerPorId);
router.post('/', verificarToken, validarPuesto, crear);
router.put('/:id', verificarToken, esAdmin, validarPuesto, actualizar);
router.delete('/:id', verificarToken, esAdmin, eliminar);

export default router;