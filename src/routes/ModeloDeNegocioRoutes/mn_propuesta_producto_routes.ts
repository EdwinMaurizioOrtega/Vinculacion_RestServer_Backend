import { Router } from 'express';
import { get_mn_propuesta_producto_by_propuesta, get_mn_propuesta_producto_by_codigo, crear_mn_propuesta_producto, actualizar_mn_propuesta_producto, eliminar_mn_propuesta_producto } from '../../controllers/ModeloDeNegocioControllers/mn_propuesta_producto_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_propuesta_producto = Router();

router_mn_propuesta_producto.get('/propuesta/:id_propuesta', validarJWT, get_mn_propuesta_producto_by_propuesta);
router_mn_propuesta_producto.get('/:codigo_producto', validarJWT, get_mn_propuesta_producto_by_codigo);
router_mn_propuesta_producto.post('/', validarJWT, crear_mn_propuesta_producto);
router_mn_propuesta_producto.put('/:codigo_producto', validarJWT, actualizar_mn_propuesta_producto);
router_mn_propuesta_producto.delete('/:codigo_producto', validarJWT, eliminar_mn_propuesta_producto);

export default router_mn_propuesta_producto;