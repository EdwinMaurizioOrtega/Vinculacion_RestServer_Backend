import { Router } from 'express';
import { get_cat_nivel_ingresos } from '../../controllers/CatControllers/cat_nivel_ingresos_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatNivelIngresos = Router();

RouterCatNivelIngresos.get('/',validarJWT, get_cat_nivel_ingresos);

export default RouterCatNivelIngresos;