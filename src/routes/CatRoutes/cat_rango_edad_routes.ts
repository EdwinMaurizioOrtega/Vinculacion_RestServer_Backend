import { Router } from 'express';
import { get_cat_rango_edad } from '../../controllers/CatControllers/cat_rango_edad_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterRangoEdad = Router();

RouterRangoEdad.get('/',validarJWT, get_cat_rango_edad);

export default RouterRangoEdad;