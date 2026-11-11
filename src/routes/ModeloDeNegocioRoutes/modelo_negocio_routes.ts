import { Router } from 'express';
import {
    getModelosNegocio,
    getModeloNegocioById,
    crearModeloNegocio,
    actualizarModeloNegocio,
    cambiarEstadoModeloNegocio,
    eliminarModeloNegocio
} from '../../controllers/ModeloDeNegocioControllers/modelo_negocio_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_modelo_negocio = Router();

router_modelo_negocio.get('/', validarJWT, getModelosNegocio);
router_modelo_negocio.get('/:id', validarJWT, getModeloNegocioById);
router_modelo_negocio.post('/', validarJWT, crearModeloNegocio);
router_modelo_negocio.put('/:id', validarJWT, actualizarModeloNegocio);
router_modelo_negocio.put('/:id/estado', validarJWT, cambiarEstadoModeloNegocio);
router_modelo_negocio.delete('/:id', validarJWT, eliminarModeloNegocio);

export default router_modelo_negocio;
