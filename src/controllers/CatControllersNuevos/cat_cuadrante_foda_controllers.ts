import type { Request, Response } from 'express';
import CatCuadranteFoda from '../../models/CatModelsNuevos/cat_cuadrante_foda_models.js';

export const get_cat_cuadrante_foda = async (req: Request, res: Response) => {
    try {
        const data = await CatCuadranteFoda.findAll({
            where: { activo: true },
            attributes: ["id", "codigo", "descripcion", "orden", "activo"],
            order: [['orden', 'ASC']]
        });

        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener cat_cuadrante_foda' });
    }
};
