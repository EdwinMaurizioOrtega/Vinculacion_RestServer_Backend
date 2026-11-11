import { Router } from 'express';
import { get_mn_clientes_canales, upsert_mn_clientes_canales } from '../../controllers/ModeloDeNegocioControllers/mn_clientes_canales_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_clientes_canales = Router();

router_mn_clientes_canales.get('/:id_modelo', validarJWT, get_mn_clientes_canales);
router_mn_clientes_canales.post('/:id_modelo', validarJWT, upsert_mn_clientes_canales);

export default router_mn_clientes_canales;