import type { Request, Response } from 'express';
import CatCategoriaInsumo from '../../models/CatModelsNuevos/cat_categoria_insumo_models.js';

export const get_cat_categoria_insumo = async (req: Request, res: Response) => {
    try {
        const data = await CatCategoriaInsumo.findAll({
            where: { activo: true },
            attributes: ["id", "descripcion", "activo"]
        });

        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener cat_categoria_insumo' });
    }
};
