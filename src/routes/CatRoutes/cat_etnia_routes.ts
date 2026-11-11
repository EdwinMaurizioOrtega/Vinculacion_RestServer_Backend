import { Router } from 'express';
import { get_cat_etnia } from '../../controllers/CatControllers/cat_etnia_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';


const RouterEtnia = Router();

RouterEtnia.get('/',validarJWT, get_cat_etnia);

export default RouterEtnia;