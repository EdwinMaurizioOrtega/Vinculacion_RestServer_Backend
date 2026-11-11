import type{ Request, Response } from 'express';
import CatNivelIngresos from '../../models/CatModels/cat_nivel_ingresos_models.js';

export const get_cat_nivel_ingresos = async (req: Request, res: Response): Promise<Response> => {
    try {
        const ingresos = await CatNivelIngresos.findAll({
            where: { activo: 1 },
            order: [['orden', 'ASC']]
        });

        return res.status(200).json({
            total: ingresos.length,
            data: ingresos
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener niveles de ingresos' });
    }
};