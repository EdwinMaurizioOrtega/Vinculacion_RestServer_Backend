import { Router } from 'express';
import { get_mn_proyeccion_supuestos, upsert_mn_proyeccion_supuestos } from '../../controllers/ModeloDeNegocioControllers/mn_proyeccion_supuestos_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_proyeccion_supuestos = Router();

router_mn_proyeccion_supuestos.get('/:id_modelo', validarJWT, get_mn_proyeccion_supuestos);
router_mn_proyeccion_supuestos.post('/:id_modelo', validarJWT, upsert_mn_proyeccion_supuestos);

export default router_mn_proyeccion_supuestos;