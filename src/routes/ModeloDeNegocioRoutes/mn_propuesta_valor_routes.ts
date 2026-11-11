import { Router } from 'express';
import { get_mn_propuesta_valor, upsert_mn_propuesta_valor } from '../../controllers/ModeloDeNegocioControllers/mn_propuesta_valor_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_propuesta_valor = Router();

router_mn_propuesta_valor.get('/:id_modelo', validarJWT, get_mn_propuesta_valor);
router_mn_propuesta_valor.post('/:id_modelo', validarJWT, upsert_mn_propuesta_valor);

export default router_mn_propuesta_valor;