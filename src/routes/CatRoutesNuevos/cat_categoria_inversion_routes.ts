import { Router } from 'express';

import { validarJWT } from '../../helpers/validarJWT.js';
import { get_cat_categoria_inversion } from '../../controllers/CatControllersNuevos/cat_categoria_inversion_controllers.js';

const router_cat_categoria_inversion = Router();

router_cat_categoria_inversion.get('/', validarJWT, get_cat_categoria_inversion);

export default router_cat_categoria_inversion;