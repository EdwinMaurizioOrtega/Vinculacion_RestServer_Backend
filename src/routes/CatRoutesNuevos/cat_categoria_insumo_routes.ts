import { Router } from 'express';

import { validarJWT } from '../../helpers/validarJWT.js';
import { get_cat_categoria_insumo } from '../../controllers/CatControllersNuevos/cat_categoria_insumo_controllers.js';


const router_cat_categoria_insumo = Router();

router_cat_categoria_insumo.get('/', validarJWT, get_cat_categoria_insumo);

export default router_cat_categoria_insumo;