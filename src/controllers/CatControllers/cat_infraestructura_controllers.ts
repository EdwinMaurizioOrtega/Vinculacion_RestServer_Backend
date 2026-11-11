import type{ Request, Response } from 'express';
import CatInfraestructura from '../../models/CatModels/cat_infraestructura_models.js';

export const get_cat_infraestructura = async (req: Request, res: Response): Promise<Response> => {
    try {
        const infraestructura = await CatInfraestructura.findAll({
            where: { activo: 1 }
        });

        return res.status(200).json({
            total: infraestructura.length,
            data: infraestructura
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener infraestructura' });
    }
};

