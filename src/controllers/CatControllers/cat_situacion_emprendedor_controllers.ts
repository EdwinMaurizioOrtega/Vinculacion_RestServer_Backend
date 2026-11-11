import type{ Request, Response } from 'express';
import CatSituacionEmprendedor from '../../models/CatModels/cat_situacion_emprendedor_models.js';

export const get_cat_situacion_emprendedor = async (req: Request, res: Response): Promise<Response> => {
    try {
        const situaciones = await CatSituacionEmprendedor.findAll({
            where: { activo: 1 }
        });

        return res.status(200).json({
            total: situaciones.length,
            data: situaciones
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener situación del emprendedor' });
    }
};