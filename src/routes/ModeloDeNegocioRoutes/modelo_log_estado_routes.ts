import { Router } from 'express';
import { get_modelo_log_estado_by_modelo } from '../../controllers/ModeloDeNegocioControllers/modelo_log_estado_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_modelo_log_estado = Router();

router_modelo_log_estado.get('/modelo/:id_modelo', validarJWT, get_modelo_log_estado_by_modelo);

export default router_modelo_log_estado;