import { Router } from 'express';
import { actualizarRequerimiento, agregarRequerimiento, eliminarRequerimiento, getRequerimientos } from '../../controllers/Formularios_controllers/formulario_asist_requerimiento.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const RouterFormularioAsistRequerimiento = Router();

RouterFormularioAsistRequerimiento.get('/',validarJWT, getRequerimientos);
RouterFormularioAsistRequerimiento.post('/',validarJWT, agregarRequerimiento);
RouterFormularioAsistRequerimiento.put('/:id',validarJWT, actualizarRequerimiento);
RouterFormularioAsistRequerimiento.delete('/:id',validarJWT, eliminarRequerimiento);

export default RouterFormularioAsistRequerimiento;