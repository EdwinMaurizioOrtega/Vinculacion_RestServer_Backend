import type{ Request, Response } from 'express';
import CatRangoEdad from '../../models/CatModels/cat_rango_edad_models.js';

export const get_cat_rango_edad = async (req: Request, res: Response) => {
    try {
        const rangos = await CatRangoEdad.findAll({
            where: { activo: true },
            order: [['edad_min', 'ASC']]
        });

        return res.status(200).json({
            total: rangos.length,
            data: rangos
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener rangos de edad' });
    }
};