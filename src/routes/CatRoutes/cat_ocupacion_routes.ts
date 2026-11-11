import { Router } from 'express';
import { get_cat_ocupacion } from '../../controllers/CatControllers/cat_ocupacion_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatOcupacion = Router();

// Endpoint definido
RouterCatOcupacion.get('/',validarJWT, get_cat_ocupacion);

export default RouterCatOcupacion;