import { Router } from 'express';
import { get_cat_estado_usuario } from '../../controllers/UsuarioControllers/cat_estado_usuario_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterCat_estado_usuario = Router();

RouterCat_estado_usuario.get('/', validarJWT,get_cat_estado_usuario);

export default RouterCat_estado_usuario;