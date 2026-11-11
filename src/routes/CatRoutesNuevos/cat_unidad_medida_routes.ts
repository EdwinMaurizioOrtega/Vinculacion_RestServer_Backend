import { Router } from 'express';

import { validarJWT } from '../../helpers/validarJWT.js';
import { get_cat_unidad_medida } from '../../controllers/CatControllersNuevos/cat_unidad_medida_controllers.js';

const router_cat_unidad_medida = Router();

router_cat_unidad_medida.get('/', validarJWT, get_cat_unidad_medida);

export default router_cat_unidad_medida;