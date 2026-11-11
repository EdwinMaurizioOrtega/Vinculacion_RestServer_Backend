import type{ Request, Response } from 'express';
import CatSectorEmprendimiento from '../../models/CatModels/cat_sector_emprendimiento_models.js';

export const get_cat_sector_emprendimiento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const sectores = await CatSectorEmprendimiento.findAll({
            where: { activo: 1 }
        });

        return res.status(200).json({
            total: sectores.length,
            data: sectores
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener sectores de emprendimiento' });
    }
};