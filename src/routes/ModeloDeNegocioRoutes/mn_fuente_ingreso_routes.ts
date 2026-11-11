import { Router } from 'express';
import { get_mn_fuente_ingreso_by_modelo, crear_mn_fuente_ingreso, actualizar_mn_fuente_ingreso, eliminar_mn_fuente_ingreso } from '../../controllers/ModeloDeNegocioControllers/mn_fuente_ingreso_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_fuente_ingreso = Router();

router_mn_fuente_ingreso.get('/modelo/:id_modelo', validarJWT, get_mn_fuente_ingreso_by_modelo);
router_mn_fuente_ingreso.post('/modelo/:id_modelo', validarJWT, crear_mn_fuente_ingreso);
router_mn_fuente_ingreso.put('/:id', validarJWT, actualizar_mn_fuente_ingreso);
router_mn_fuente_ingreso.delete('/:id', validarJWT, eliminar_mn_fuente_ingreso);

export default router_mn_fuente_ingreso;