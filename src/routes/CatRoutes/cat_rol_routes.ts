import { Router } from 'express';
import { get_cat_rol } from '../../controllers/CatControllers/cat_rol_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatRol = Router();

RouterCatRol.get('/',validarJWT, get_cat_rol);

export default RouterCatRol;