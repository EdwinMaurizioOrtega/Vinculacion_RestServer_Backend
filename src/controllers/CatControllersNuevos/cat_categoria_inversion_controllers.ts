import type { Request, Response } from 'express';
import CatCategoriaInversion from '../../models/CatModelsNuevos/cat_categoria_inversion_models.js';

export const get_cat_categoria_inversion = async (req: Request, res: Response) => {
    try {
        const data = await CatCategoriaInversion.findAll({
            where: { activo: true },
            attributes: ["id", "descripcion", "activo"]
        });

        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener cat_categoria_inversion' });
    }
};
