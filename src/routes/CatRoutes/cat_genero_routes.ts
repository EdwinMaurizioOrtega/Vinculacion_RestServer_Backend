import { Router } from 'express';
import { get_cat_genero } from '../../controllers/CatControllers/cat_genero_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';


const RouterCatGenero = Router();

RouterCatGenero.get('/',validarJWT, get_cat_genero);

export default RouterCatGenero;