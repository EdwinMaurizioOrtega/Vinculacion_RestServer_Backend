import { Router } from 'express';
import { createFormularioAsistencia, deleteFormularioAsistencia, getFormularioAsistenciaById, getFormulariosAsistencia, updateFormularioAsistencia } from '../../controllers/Formularios_controllers/formulario_asistencia_tecnica_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const Routerformulario_asistencia_tecnica = Router();

Routerformulario_asistencia_tecnica.get('/',validarJWT, getFormulariosAsistencia);
Routerformulario_asistencia_tecnica.get('/:id',validarJWT, getFormularioAsistenciaById);
Routerformulario_asistencia_tecnica.post('/',validarJWT, createFormularioAsistencia);
Routerformulario_asistencia_tecnica.put('/:id',validarJWT, updateFormularioAsistencia);
Routerformulario_asistencia_tecnica.delete('/:id',validarJWT, deleteFormularioAsistencia);

export default Routerformulario_asistencia_tecnica;