import { Router } from 'express';

import { validarJWT } from '../../helpers/validarJWT.js';
import { get_cat_grupo_seccion } from '../../controllers/CatControllersNuevos/cat_grupo_seccion_controllers.js';

const router_cat_grupo_seccion = Router();

router_cat_grupo_seccion.get('/', validarJWT, get_cat_grupo_seccion);

export default router_cat_grupo_seccion;