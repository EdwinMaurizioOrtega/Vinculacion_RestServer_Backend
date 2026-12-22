import { Router } from 'express';
import { cambiarEstadoUsuario, deleteUsuario, getUsuarios, postUsuario, putUsuario, resetIntentosFallidos } from '../../controllers/UsuarioControllers/usuariosControllers.js';


import { body, check } from 'express-validator';
import { validarJWT } from '../../helpers/validarJWT.js'; // Tu archivo de middleware
import { validarCampos } from '../../midelleware/validarcampos.js';
import { validarAdmin } from '../../midelleware/validarAdmin.js';


const RouterUsuarios = Router();


RouterUsuarios.get('/', validarJWT, validarAdmin, getUsuarios);


RouterUsuarios.post('/', [
    validarJWT,
    validarAdmin,
    body('cuenta').isString().trim().isLength({ min: 4, max: 60 }),
    body('correo').trim().isEmail().customSanitizer(value => typeof value === 'string' ? value.toLowerCase() : value).isLength({ max: 120 }),
    body('contrasena', 'La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un símbolo').isString().matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
    body('nombres').isString().trim().isLength({ min: 1, max: 100 }),
    body('apellidos').isString().trim().isLength({ min: 1, max: 100 }),
    body('id_rol').isInt({ min: 1 }),
    body('fecha_vigencia_desde').matches(/^\d{4}-\d{2}-\d{2}$/).isISO8601({ strict: true }),
    body('fecha_vigencia_hasta').optional({ nullable: true }).matches(/^\d{4}-\d{2}-\d{2}$/).isISO8601({ strict: true }),
    body('id_estado').optional().isInt({ min: 1 }),
    body('activo').optional().isBoolean({ strict: true }),
    body('requiere_cambio_pass').optional().isBoolean({ strict: true }),
    validarCampos
], postUsuario);


RouterUsuarios.put('/:id', [
    validarJWT,
    validarAdmin,
    check('id', 'El ID debe ser numérico').isNumeric(),
    validarCampos
], putUsuario);

RouterUsuarios.delete('/:id', validarJWT, validarAdmin, deleteUsuario);

RouterUsuarios.patch('/estado/:id', validarJWT, validarAdmin, cambiarEstadoUsuario);

RouterUsuarios.patch('/intentos/:id', [
    validarJWT,
    validarAdmin,
    check('id', 'El ID debe ser numérico').isNumeric(),
    // Validamos que si envían el campo, sea exactamente 0
    check('intentos_fallidos')
        .optional()
        .custom((value) => {
            if (parseInt(value) !== 0) {
                throw new Error('Solo se permite resetear el valor a 0');
            }
            return true;
        }),
    validarCampos
], resetIntentosFallidos);



export default RouterUsuarios;
