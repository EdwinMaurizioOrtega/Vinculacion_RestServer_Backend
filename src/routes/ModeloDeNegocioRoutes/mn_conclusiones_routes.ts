import { Router } from 'express';
import { get_mn_conclusiones, upsert_mn_conclusiones } from '../../controllers/ModeloDeNegocioControllers/mn_conclusiones_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_conclusiones = Router();

router_mn_conclusiones.get('/:id_modelo', validarJWT, get_mn_conclusiones);
router_mn_conclusiones.post('/:id_modelo', validarJWT, upsert_mn_conclusiones);

export default router_mn_conclusiones;