import { Router } from 'express';
import { get_mn_costo_fijo_by_modelo, crear_mn_costo_fijo, actualizar_mn_costo_fijo, eliminar_mn_costo_fijo } from '../../controllers/ModeloDeNegocioControllers/mn_costo_fijo_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_costo_fijo = Router();

router_mn_costo_fijo.get('/modelo/:id_modelo', validarJWT, get_mn_costo_fijo_by_modelo);
router_mn_costo_fijo.post('/modelo/:id_modelo', validarJWT, crear_mn_costo_fijo);
router_mn_costo_fijo.put('/:id', validarJWT, actualizar_mn_costo_fijo);
router_mn_costo_fijo.delete('/:id', validarJWT, eliminar_mn_costo_fijo);

export default router_mn_costo_fijo;