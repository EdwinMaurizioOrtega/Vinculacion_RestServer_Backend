import { Router } from 'express';

import { validarJWT } from '../../helpers/validarJWT.js';
import { actualizar_mn_canvas, crear_mn_canvas, eliminar_mn_canvas, get_mn_canvas_by_modelo } from '../../controllers/ModeloDeNegocioControllers/mn_canvas_controllers.js';

const router_mn_canvas = Router();

router_mn_canvas.get('/modelo/:id_modelo', validarJWT, get_mn_canvas_by_modelo);
router_mn_canvas.post('/modelo/:id_modelo', validarJWT, crear_mn_canvas);
router_mn_canvas.put('/:id', validarJWT, actualizar_mn_canvas);
router_mn_canvas.delete('/:id', validarJWT, eliminar_mn_canvas);

export default router_mn_canvas;