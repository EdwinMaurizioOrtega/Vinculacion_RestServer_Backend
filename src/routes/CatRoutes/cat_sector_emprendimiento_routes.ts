import { Router } from 'express';
import { get_cat_sector_emprendimiento } from '../../controllers/CatControllers/cat_sector_emprendimiento_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatSectorEmprendimiento = Router();

RouterCatSectorEmprendimiento.get('/',validarJWT, get_cat_sector_emprendimiento);

export default RouterCatSectorEmprendimiento;