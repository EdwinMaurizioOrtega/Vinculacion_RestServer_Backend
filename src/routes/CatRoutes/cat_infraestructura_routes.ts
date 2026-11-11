import { Router } from 'express';
import { get_cat_infraestructura } from '../../controllers/CatControllers/cat_infraestructura_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatInfraestructura = Router();

RouterCatInfraestructura.get('/',validarJWT, get_cat_infraestructura);

export default RouterCatInfraestructura;

