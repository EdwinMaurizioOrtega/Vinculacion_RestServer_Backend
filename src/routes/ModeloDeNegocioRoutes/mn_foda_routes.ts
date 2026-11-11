import { Router } from 'express';
import { get_mn_foda_by_modelo, crear_mn_foda, actualizar_mn_foda, eliminar_mn_foda } from '../../controllers/ModeloDeNegocioControllers/mn_foda_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_foda = Router();

router_mn_foda.get('/modelo/:id_modelo', validarJWT, get_mn_foda_by_modelo);
router_mn_foda.post('/modelo/:id_modelo', validarJWT, crear_mn_foda);
router_mn_foda.put('/:id', validarJWT, actualizar_mn_foda);
router_mn_foda.delete('/:id', validarJWT, eliminar_mn_foda);

export default router_mn_foda;