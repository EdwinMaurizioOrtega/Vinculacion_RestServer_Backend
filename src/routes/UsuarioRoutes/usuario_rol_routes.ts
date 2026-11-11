import { Router } from 'express';
import {
    getUsuarioRoles,
    getUsuarioRolById,
    createUsuarioRol,
    updateUsuarioRol,
    deleteUsuarioRol
} from '../../controllers/UsuarioControllers/usuario_rol_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const routerUsuarioRol = Router();

routerUsuarioRol.get('/',validarJWT, getUsuarioRoles);
routerUsuarioRol.get('/:id',validarJWT, getUsuarioRolById);
routerUsuarioRol.post('/',validarJWT, createUsuarioRol);
routerUsuarioRol.put('/:id',validarJWT, updateUsuarioRol);
routerUsuarioRol.delete('/:id',validarJWT, deleteUsuarioRol);

export default routerUsuarioRol;