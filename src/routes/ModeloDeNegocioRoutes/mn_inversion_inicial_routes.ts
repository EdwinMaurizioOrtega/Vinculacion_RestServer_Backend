import { Router } from 'express';
import { get_mn_inversion_inicial_by_modelo, crear_mn_inversion_inicial, actualizar_mn_inversion_inicial, eliminar_mn_inversion_inicial } from '../../controllers/ModeloDeNegocioControllers/mn_inversion_inicial_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_inversion_inicial = Router();

router_mn_inversion_inicial.get('/modelo/:id_modelo', validarJWT, get_mn_inversion_inicial_by_modelo);
router_mn_inversion_inicial.post('/modelo/:id_modelo', validarJWT, crear_mn_inversion_inicial);
router_mn_inversion_inicial.put('/:id', validarJWT, actualizar_mn_inversion_inicial);
router_mn_inversion_inicial.delete('/:id', validarJWT, eliminar_mn_inversion_inicial);

export default router_mn_inversion_inicial;