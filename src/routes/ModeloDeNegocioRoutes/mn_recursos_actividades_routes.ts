import { Router } from 'express';
import { get_mn_recursos_actividades, upsert_mn_recursos_actividades } from '../../controllers/ModeloDeNegocioControllers/mn_recursos_actividades_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_recursos_actividades = Router();

router_mn_recursos_actividades.get('/:id_modelo', validarJWT, get_mn_recursos_actividades);
router_mn_recursos_actividades.post('/:id_modelo', validarJWT, upsert_mn_recursos_actividades);

export default router_mn_recursos_actividades;