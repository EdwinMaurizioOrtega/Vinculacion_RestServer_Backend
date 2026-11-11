import { Router } from 'express';
import { get_mn_portafolio_producto_by_fuente, crear_mn_portafolio_producto, actualizar_mn_portafolio_producto, eliminar_mn_portafolio_producto } from '../../controllers/ModeloDeNegocioControllers/mn_portafolio_producto_controllers.js';
import { validarJWT } from '../../helpers/validarJWT.js';

const router_mn_portafolio_producto = Router();

router_mn_portafolio_producto.get('/fuente/:id_fuente_ingreso', validarJWT, get_mn_portafolio_producto_by_fuente);
router_mn_portafolio_producto.post('/fuente/:id_fuente_ingreso', validarJWT, crear_mn_portafolio_producto);
router_mn_portafolio_producto.put('/:id', validarJWT, actualizar_mn_portafolio_producto);
router_mn_portafolio_producto.delete('/:id', validarJWT, eliminar_mn_portafolio_producto);

export default router_mn_portafolio_producto;