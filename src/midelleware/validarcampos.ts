import type { NextFunction, Request, Response } from 'express';
import { validationResult } from 'express-validator';

export const validarCampos = (req: Request, res: Response, next: NextFunction) => {
    const errores = validationResult(req);
    
    if (!errores.isEmpty()) {
        // Retornamos el array de errores para que sea más legible en el frontend
        return res.status(400).json({
            ok: false,
            errores: errores.mapped() // .mapped() da un objeto con el campo como llave
        });
    }
    
    next();
};