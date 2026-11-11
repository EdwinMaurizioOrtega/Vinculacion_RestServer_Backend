import type{ Request, Response } from 'express';
import CatEtnia from '../../models/CatModels/cat_etnia_models.js';


export const get_cat_etnia = async (req: Request, res: Response) => {
    try {
        const etnias = await CatEtnia.findAll({
            where: { activo: true },
            attributes: ['id', 'descripcion', 'activo']
        });

        return res.status(200).json({
            total: etnias.length,
            data: etnias
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener etnias' });
    }
};