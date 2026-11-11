import type{ Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const getJwtSecret = (): string => {
    const secret = process.env.CLAVESECRETATOKEN?.trim();
    if (!secret) throw new Error('La variable CLAVESECRETATOKEN no está configurada');
    return secret;
};

export const validarJWT = (req: Request, res: Response, next: NextFunction) => {
    // Leer el token del header
    const token = req.header('token-vinculacion');

    if (!token) {
        return res.status(401).json({ msg: 'No hay token en la petición' });
    }

    let secret: string;
    try {
        secret = getJwtSecret();
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error de configuración del servidor' });
    }

    try {

      
        
        // Verificamos
        const payload = jwt.verify(token, secret) as any;
        
        // Inyectar el payload en el request
        (req as any).usuario = payload;
        
        next();
    } catch (error) {
        return res.status(401).json({ msg: 'Token no válido o expirado' });
    }
};