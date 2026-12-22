import { Router } from 'express';
import {
    getUsuarioRoles,
    getUsuarioRolById,
    createUsuarioRol,
    updateUsuarioRol,
    deleteUsuarioRol
} from '../../controllers/UsuarioControllers/usuario_rol_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';
import { validarAdmin } from '../../midelleware/validarAdmin.js';

const routerUsuarioRol = Router();

routerUsuarioRol.get('/',validarJWT, getUsuarioRoles);
routerUsuarioRol.get('/:id',validarJWT, getUsuarioRolById);
routerUsuarioRol.post('/',validarJWT, validarAdmin, createUsuarioRol);
routerUsuarioRol.put('/:id',validarJWT, validarAdmin, updateUsuarioRol);
routerUsuarioRol.delete('/:id',validarJWT, validarAdmin, deleteUsuarioRol);

export default routerUsuarioRol;
