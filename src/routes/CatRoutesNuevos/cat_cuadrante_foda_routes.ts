import { Router } from 'express';

import { validarJWT } from '../../helpers/validarJWT.js';
import { get_cat_cuadrante_foda } from '../../controllers/CatControllersNuevos/cat_cuadrante_foda_controllers.js';

const router_cat_cuadrante_foda = Router();

router_cat_cuadrante_foda.get('/', validarJWT, get_cat_cuadrante_foda);

export default router_cat_cuadrante_foda;