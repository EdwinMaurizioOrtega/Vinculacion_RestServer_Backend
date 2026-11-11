import type{ Request, Response } from 'express';
import CatNivelEstudios from '../../models/CatModels/cat_nivel_estudios_models.js';

export const get_cat_nivel_estudios = async (req: Request, res: Response): Promise<Response> => {
    try {
        const niveles = await CatNivelEstudios.findAll({
            where: { activo: 1 },
            order: [['orden', 'ASC']] // Se ordena por el campo orden de forma ascendente
        });

        return res.status(200).json({
            total: niveles.length,
            data: niveles
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener niveles de estudio' });
    }
};