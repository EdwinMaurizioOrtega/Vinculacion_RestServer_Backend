import { Router } from 'express';

import { validarJWT } from '../../helpers/validarJWT.js';
import { get_cat_bloque_canvas } from '../../controllers/CatControllersNuevos/cat_bloque_canvas_controllers.js';

const router_cat_bloque_canvas = Router();

router_cat_bloque_canvas.get('/', validarJWT, get_cat_bloque_canvas);

export default router_cat_bloque_canvas;