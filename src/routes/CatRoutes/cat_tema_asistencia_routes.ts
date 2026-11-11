import { Router } from 'express';
import { get_cat_tema_asistencia } from '../../controllers/CatControllers/cat_tema_asistencia_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatTemaAsistencia = Router();

RouterCatTemaAsistencia.get('/',validarJWT, get_cat_tema_asistencia);

export default RouterCatTemaAsistencia;