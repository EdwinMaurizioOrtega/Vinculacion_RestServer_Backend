import { Router } from 'express';
import {
    getPerfiles,
    getPerfilById,
    createPerfil,
    updatePerfil,
    deletePerfil
} from '../../controllers/UsuarioControllers/perfil_usuario_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const routerPerfilUsuario = Router();

routerPerfilUsuario.get('/',validarJWT, getPerfiles);
routerPerfilUsuario.get('/:id',validarJWT, getPerfilById);
routerPerfilUsuario.post('/',validarJWT, createPerfil);
routerPerfilUsuario.put('/:id',validarJWT, updatePerfil);
routerPerfilUsuario.delete('/:id',validarJWT, deletePerfil);

export default routerPerfilUsuario;