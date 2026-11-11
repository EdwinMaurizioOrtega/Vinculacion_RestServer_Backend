import { Router } from 'express';
import { 
    crearAuditoriaAcceso, 
    getAuditoriaAcceso, 
    getAuditoriaAccesoById 
} from '../../controllers/AuditoriaControllers/auditoria_acceso_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router = Router();

// Ruta para obtener todos los registros (Soporta paginación y filtros por Query Params)
router.get('/',validarJWT, getAuditoriaAcceso);

// Ruta para inspeccionar un evento específico a través de su ID
router.get('/:id',validarJWT, getAuditoriaAccesoById);

// Ruta para registrar un nuevo evento de seguridad en el sistema
router.post('/',validarJWT, crearAuditoriaAcceso);

export default router;