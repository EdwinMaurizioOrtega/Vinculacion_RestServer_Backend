import { Router } from 'express';
import { get_cat_estado_civil } from '../../controllers/CatControllers/cat_estado_civil_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';


const RouterEstadoCivil = Router();

RouterEstadoCivil.get('/',validarJWT, get_cat_estado_civil);

export default RouterEstadoCivil;