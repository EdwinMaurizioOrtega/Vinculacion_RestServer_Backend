import { Router } from 'express';
import {
    getRolRutasAcceso,
    getRolRutaAccesoById,
    createRolRutaAcceso,
    updateRolRutaAcceso,
    deleteRolRutaAcceso
} from '../../controllers/UsuarioControllers/rol_ruta_acceso_controller.js'; // Asegúrate de que apunte al archivo de arriba
import { validarJWT } from '../../helpers/validarJWT.js';

const routerRolRutaAcceso = Router();

routerRolRutaAcceso.get('/',validarJWT, getRolRutasAcceso);
routerRolRutaAcceso.get('/:id',validarJWT, getRolRutaAccesoById as any);
routerRolRutaAcceso.post('/',validarJWT, createRolRutaAcceso as any);
routerRolRutaAcceso.put('/:id',validarJWT, updateRolRutaAcceso as any);
routerRolRutaAcceso.delete('/:id',validarJWT, deleteRolRutaAcceso as any);

export default routerRolRutaAcceso;