import { Router } from 'express';
import { get_cat_nivel_estudios } from '../../controllers/CatControllers/cat_nivel_estudios_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatNivelEstudios = Router();

RouterCatNivelEstudios.get('/',validarJWT, get_cat_nivel_estudios);

export default RouterCatNivelEstudios;