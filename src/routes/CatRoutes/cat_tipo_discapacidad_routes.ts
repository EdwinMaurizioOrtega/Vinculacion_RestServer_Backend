import { Router } from 'express';
import { get_cat_tipo_discapacidad } from '../../controllers/CatControllers/cat_tipo_discapacidad_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatTipoDiscapacidad = Router();

RouterCatTipoDiscapacidad.get('/',validarJWT, get_cat_tipo_discapacidad);

export default RouterCatTipoDiscapacidad;