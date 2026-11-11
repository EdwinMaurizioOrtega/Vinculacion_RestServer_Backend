import { Router } from 'express';
import {
    getFormulariosRefSector,
    getFormularioRefSectorById,
    crearFormularioRefSector,
    actualizarFormularioRefSector,
    eliminarFormularioRefSector
} from '../../controllers/Formularios_controllers/formulario_ref_sector_controller.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const routerFormularioRefSector = Router();

routerFormularioRefSector.get('/',validarJWT, getFormulariosRefSector);
routerFormularioRefSector.get('/:id',validarJWT, getFormularioRefSectorById);
routerFormularioRefSector.post('/',validarJWT, crearFormularioRefSector);
routerFormularioRefSector.put('/:id',validarJWT, actualizarFormularioRefSector);
routerFormularioRefSector.delete('/:id',validarJWT, eliminarFormularioRefSector);

export default routerFormularioRefSector;