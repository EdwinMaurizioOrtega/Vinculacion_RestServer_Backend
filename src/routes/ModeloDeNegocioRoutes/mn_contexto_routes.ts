import { Router } from 'express';
import { get_mn_contexto, upsert_mn_contexto } from '../../controllers/ModeloDeNegocioControllers/mn_contexto_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_contexto = Router();

router_mn_contexto.get('/:id_modelo', validarJWT, get_mn_contexto);
router_mn_contexto.post('/:id_modelo', validarJWT, upsert_mn_contexto);

export default router_mn_contexto;