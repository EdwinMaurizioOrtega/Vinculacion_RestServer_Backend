import { Router } from 'express';
import {
    getFormulariosReferenciaGeneral,
    getFormularioReferenciaGeneralById,
    crearFormularioReferenciaGeneral,
    actualizarFormularioReferenciaGeneral,
    eliminarFormularioReferenciaGeneral
} from '../../controllers/Formularios_controllers/formulario_referencia_general_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const routerFormularioReferenciaGeneral = Router();

routerFormularioReferenciaGeneral.get('/',validarJWT, getFormulariosReferenciaGeneral);
routerFormularioReferenciaGeneral.get('/:id',validarJWT, getFormularioReferenciaGeneralById);
routerFormularioReferenciaGeneral.post('/',validarJWT, crearFormularioReferenciaGeneral);
routerFormularioReferenciaGeneral.put('/:id',validarJWT, actualizarFormularioReferenciaGeneral);
routerFormularioReferenciaGeneral.delete('/:id',validarJWT,eliminarFormularioReferenciaGeneral);

export default routerFormularioReferenciaGeneral;
