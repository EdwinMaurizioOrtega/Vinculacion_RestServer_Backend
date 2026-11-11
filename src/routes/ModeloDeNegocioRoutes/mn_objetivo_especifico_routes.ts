import { Router } from 'express';
import { get_mn_objetivo_especifico_by_modelo, crear_mn_objetivo_especifico, actualizar_mn_objetivo_especifico, eliminar_mn_objetivo_especifico } from '../../controllers/ModeloDeNegocioControllers/mn_objetivo_especifico_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_objetivo_especifico = Router();

router_mn_objetivo_especifico.get('/modelo/:id_modelo', validarJWT, get_mn_objetivo_especifico_by_modelo);
router_mn_objetivo_especifico.post('/modelo/:id_modelo', validarJWT, crear_mn_objetivo_especifico);
router_mn_objetivo_especifico.put('/:id', validarJWT, actualizar_mn_objetivo_especifico);
router_mn_objetivo_especifico.delete('/:id', validarJWT, eliminar_mn_objetivo_especifico);

export default router_mn_objetivo_especifico;