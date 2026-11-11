import { Router } from 'express';
import { getEmprendedores, crearEmprendedor, actualizarEmprendedor, eliminarEmprendedor, getEmprendedorById } from '../../controllers/EmprendedorControllers/emprendedor_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const routerEmprendedor = Router();

// Rutas para la tabla emprendedor
routerEmprendedor.get('/',validarJWT, getEmprendedores);
routerEmprendedor.get('/:id',validarJWT, getEmprendedorById);
routerEmprendedor.post('/',validarJWT, crearEmprendedor);
routerEmprendedor.put('/:id',validarJWT, actualizarEmprendedor);
routerEmprendedor.delete('/:id',validarJWT, eliminarEmprendedor);

export default routerEmprendedor;