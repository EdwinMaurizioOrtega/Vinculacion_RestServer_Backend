import { Router } from 'express';
import { get_cat_tipo_oferta } from '../../controllers/CatControllers/cat_tipo_oferta_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCatTipoOferta = Router();

RouterCatTipoOferta.get('/',validarJWT, get_cat_tipo_oferta);

export default RouterCatTipoOferta;