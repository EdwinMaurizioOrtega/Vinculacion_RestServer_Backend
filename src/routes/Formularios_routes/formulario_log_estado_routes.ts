import { Router } from 'express';
import { createLogEstado, getLogEstadoById, getLogsEstado } from '../../controllers/Formularios_controllers/formulario_log_estado_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';



const routerFormLogEstado = Router();

routerFormLogEstado.get('/',validarJWT, getLogsEstado);
routerFormLogEstado.get('/:id',validarJWT, getLogEstadoById);
routerFormLogEstado.post('/',validarJWT, createLogEstado);

export default routerFormLogEstado;