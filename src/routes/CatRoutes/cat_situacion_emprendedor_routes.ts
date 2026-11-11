import { Router } from 'express';
import { get_cat_situacion_emprendedor } from '../../controllers/CatControllers/cat_situacion_emprendedor_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatSituacionEmprendedor = Router();

RouterCatSituacionEmprendedor.get('/',validarJWT, get_cat_situacion_emprendedor);

export default RouterCatSituacionEmprendedor;