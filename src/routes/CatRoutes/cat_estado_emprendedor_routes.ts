import { Router } from 'express';
import { get_cat_estado_emprendedor } from '../../controllers/CatControllers/cat_estado_emprendedor_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';


const RouterEstadoEmprendedor = Router();

RouterEstadoEmprendedor.get('/',validarJWT, get_cat_estado_emprendedor);

export default RouterEstadoEmprendedor;