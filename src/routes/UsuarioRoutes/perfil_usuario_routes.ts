import { Router } from 'express';
import {
    getPerfiles,
    getPerfilById,
    createPerfil,
    updatePerfil,
    deletePerfil
} from '../../controllers/UsuarioControllers/perfil_usuario_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';
import { validarAdmin } from '../../midelleware/validarAdmin.js';

const routerPerfilUsuario = Router();

routerPerfilUsuario.get('/',validarJWT, validarAdmin, getPerfiles);
routerPerfilUsuario.get('/:id',validarJWT, validarAdmin, getPerfilById);
routerPerfilUsuario.post('/',validarJWT, validarAdmin, createPerfil);
routerPerfilUsuario.put('/:id',validarJWT, validarAdmin, updatePerfil);
routerPerfilUsuario.delete('/:id',validarJWT, validarAdmin, deletePerfil);

export default routerPerfilUsuario;
