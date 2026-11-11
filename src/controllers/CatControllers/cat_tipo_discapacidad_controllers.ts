import type{ Request, Response } from 'express';
import CatTipoDiscapacidad from '../../models/CatModels/cat_tipo_discapacidad_models.js';

export const get_cat_tipo_discapacidad = async (req: Request, res: Response): Promise<Response> => {
    try {
        const tipos = await CatTipoDiscapacidad.findAll({
            where: { activo: 1 }
        });

        return res.status(200).json({
            total: tipos.length,
            data: tipos
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener tipos de discapacidad' });
    }
};