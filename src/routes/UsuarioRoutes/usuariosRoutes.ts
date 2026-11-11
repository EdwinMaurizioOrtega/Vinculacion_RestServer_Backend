import { Router } from 'express';
import { cambiarEstadoUsuario, deleteUsuario, getUsuarios, postUsuario, putUsuario, resetIntentosFallidos } from '../../controllers/UsuarioControllers/usuariosControllers.js';


import { check } from 'express-validator';
import { validarJWT } from '../../helpers/validarJWT.js'; // Tu archivo de middleware
import { validarCampos } from '../../midelleware/validarcampos.js';


const RouterUsuarios = Router();


RouterUsuarios.get('/', validarJWT, getUsuarios);


RouterUsuarios.post('/', [
    validarJWT,
    check('cuenta', 'La cuenta es obligatoria').not().isEmpty(),
    check('correo', 'El correo no es válido').isEmail(),
    check('cuenta', 'La cuenta debe tener al menos 4 caracteres').isLength({ min: 4 }),
    // Ejemplo de filtro
    check('contrasena', 'La contraseña debe tener al menos una mayúscula, un número y un símbolo').matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
    check('id_estado', 'El estado es obligatorio').not().isEmpty().isNumeric(),
    check('fecha_vigencia_desde', 'La fecha es obligatoria y debe ser formato YYYY-MM-DD').isDate(),
    validarCampos
], postUsuario);


RouterUsuarios.put('/:id', [
    validarJWT,
    check('id', 'El ID debe ser numérico').isNumeric(),
    validarCampos
], putUsuario);

RouterUsuarios.delete('/:id', validarJWT, deleteUsuario);

RouterUsuarios.patch('/estado/:id',  validarJWT,cambiarEstadoUsuario);

RouterUsuarios.patch('/intentos/:id', [
    validarJWT,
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
