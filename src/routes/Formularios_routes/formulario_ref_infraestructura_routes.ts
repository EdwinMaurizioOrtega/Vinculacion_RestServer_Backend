import { Router } from 'express';
import {
    getFormulariosRefInfraestructura,
    getFormularioRefInfraestructuraById,
    crearFormularioRefInfraestructura,
    actualizarFormularioRefInfraestructura,
    eliminarFormularioRefInfraestructura
} from '../../controllers/Formularios_controllers/formulario_ref_infraestructura_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const routerFormularioRefInfraestructura = Router();

routerFormularioRefInfraestructura.get('/',validarJWT, getFormulariosRefInfraestructura);
routerFormularioRefInfraestructura.get('/:id',validarJWT, getFormularioRefInfraestructuraById);
routerFormularioRefInfraestructura.post('/',validarJWT, crearFormularioRefInfraestructura);
routerFormularioRefInfraestructura.put('/:id',validarJWT, actualizarFormularioRefInfraestructura);
routerFormularioRefInfraestructura.delete('/:id',validarJWT, eliminarFormularioRefInfraestructura);

export default routerFormularioRefInfraestructura;