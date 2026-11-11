import { Router } from 'express';
import { get_mn_progreso_modelo_by_modelo, actualizar_mn_progreso_modelo } from '../../controllers/ModeloDeNegocioControllers/mn_progreso_modelo_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_progreso_modelo = Router();

router_mn_progreso_modelo.get('/modelo/:id_modelo', validarJWT, get_mn_progreso_modelo_by_modelo);
router_mn_progreso_modelo.put('/:id', validarJWT, actualizar_mn_progreso_modelo);

export default router_mn_progreso_modelo;