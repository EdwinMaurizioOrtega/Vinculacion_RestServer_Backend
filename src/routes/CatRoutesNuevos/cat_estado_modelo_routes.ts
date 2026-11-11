import { Router } from 'express';

import { validarJWT } from '../../helpers/validarJWT.js';
import { get_cat_estado_modelo } from '../../controllers/CatControllersNuevos/cat_estado_modelo_controllers.js';

const router_cat_estado_modelo = Router();

router_cat_estado_modelo.get('/', validarJWT, get_cat_estado_modelo);

export default router_cat_estado_modelo;