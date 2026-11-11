import { Router } from 'express';
import { login } from '../../controllers/UsuarioControllers/loginControllers.js';


const routerLogin = Router();

// Definimos la ruta de autenticación
// El método post es el estándar para enviar credenciales de forma segura
routerLogin.post('/', login);

export default routerLogin;