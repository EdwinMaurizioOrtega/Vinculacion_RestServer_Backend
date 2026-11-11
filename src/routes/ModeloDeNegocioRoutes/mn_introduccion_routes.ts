import { Router } from 'express';
import { get_mn_introduccion, upsert_mn_introduccion } from '../../controllers/ModeloDeNegocioControllers/mn_introduccion_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_introduccion = Router();

router_mn_introduccion.get('/:id_modelo', validarJWT, get_mn_introduccion);
router_mn_introduccion.post('/:id_modelo', validarJWT, upsert_mn_introduccion);

export default router_mn_introduccion;