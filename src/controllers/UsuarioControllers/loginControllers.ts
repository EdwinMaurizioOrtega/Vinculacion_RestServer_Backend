import type { Request, Response } from 'express';
import { Op } from 'sequelize';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Usuario from '../../models/UsuarioModels/usuariosModels.js';
import { getJwtSecret } from '../../helpers/validarJWT.js';

export const login = async (req: Request, res: Response) => {
    // Recibimos 'identificador' (que puede ser cuenta o correo) y la contraseña
    const { identificador, contrasena } = req.body;

    // Validación básica de entrada
    if (!identificador || !contrasena) {
        return res.status(400).json({ msg: 'Debe proporcionar identificador (cuenta/correo) y contraseña' });
    }

    try {
        // 1. Buscar usuario activo (ya sea por cuenta o por correo)
        const usuario = await Usuario.findOne({ 
            where: { 
                [Op.or]: [
                    { cuenta: identificador },
                    { correo: identificador }
                ],
                activo: true 
            } 
        }) as any;
        
        if (!usuario) {
            return res.status(401).json({ msg: 'Usuario o contraseña incorrectos' });
        }

        // 2. Verificar bloqueo por intentos fallidos
        if (usuario.intentos_fallidos >= 5) {
            return res.status(403).json({ msg: 'Cuenta bloqueada por seguridad. Contacte al administrador.' });
        }

        // 3. Comparar contraseña
        const esValida = bcrypt.compareSync(contrasena, usuario.contrasena_hash);
        
        if (!esValida) {
            // Incrementar contador de intentos fallidos en la base de datos
            await usuario.increment('intentos_fallidos');
            return res.status(401).json({ msg: 'Usuario o contraseña incorrectos' });
        }

        // 4. Login exitoso: Resetear intentos fallidos y actualizar fecha de acceso
        await usuario.update({
            intentos_fallidos: 0,
            fecha_ultimo_acceso: new Date()
        });

        // 5. Generar token JWT
        const token = jwt.sign(
            { id: usuario.id, cuenta: usuario.cuenta },
            getJwtSecret(),
            { expiresIn: '8h' }
        );

        // 6. Respuesta exitosa
        return res.json({
            msg: 'Login exitoso',
            token,
            usuario: { 
                id: usuario.id, 
                nombres: usuario.nombres,
                requiere_cambio_pass: usuario.requiere_cambio_pass 
            }
        });

    } catch (error) {
        console.error('Error en el login:', error);
        return res.status(500).json({ msg: 'Error interno del servidor' });
    }
};