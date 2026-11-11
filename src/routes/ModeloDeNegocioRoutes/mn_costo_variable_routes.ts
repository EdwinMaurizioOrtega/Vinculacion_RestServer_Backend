import { Router } from 'express';
import { get_mn_costo_variable_by_modelo, crear_mn_costo_variable, actualizar_mn_costo_variable, eliminar_mn_costo_variable } from '../../controllers/ModeloDeNegocioControllers/mn_costo_variable_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_costo_variable = Router();

router_mn_costo_variable.get('/modelo/:id_modelo', validarJWT, get_mn_costo_variable_by_modelo);
router_mn_costo_variable.post('/modelo/:id_modelo', validarJWT, crear_mn_costo_variable);
router_mn_costo_variable.put('/:id', validarJWT, actualizar_mn_costo_variable);
router_mn_costo_variable.delete('/:id', validarJWT, eliminar_mn_costo_variable);

export default router_mn_costo_variable;