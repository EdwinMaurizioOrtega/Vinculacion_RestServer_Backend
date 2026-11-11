import { Router } from 'express';
import { get_cat_area_asistencia } from '../../controllers/CatControllers/cat_area_asistencia_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';


const RouterCatArea = Router();

RouterCatArea.get('/', validarJWT,get_cat_area_asistencia);

export default RouterCatArea;