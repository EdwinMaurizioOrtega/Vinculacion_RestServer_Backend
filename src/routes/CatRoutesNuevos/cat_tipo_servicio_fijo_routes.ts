import { Router } from 'express';

import { validarJWT } from '../../helpers/validarJWT.js';
import { get_cat_tipo_servicio_fijo } from '../../controllers/CatControllersNuevos/cat_tipo_servicio_fijo_controllers.js';

const router_cat_tipo_servicio_fijo = Router();

router_cat_tipo_servicio_fijo.get('/', validarJWT, get_cat_tipo_servicio_fijo);

export default router_cat_tipo_servicio_fijo;