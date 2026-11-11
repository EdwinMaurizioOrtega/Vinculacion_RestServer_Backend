import type { Request, Response } from 'express';
import CatBloqueCanvas from '../../models/CatModelsNuevos/cat_bloque_canvas_models.js';


export const get_cat_bloque_canvas = async (req: Request, res: Response) => {
    try {
        const data = await CatBloqueCanvas.findAll({
            where: { activo: true },
            attributes: ["id", "codigo", "descripcion", "orden", "activo"],
            order: [['orden', 'ASC']]
        });

        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener cat_bloque_canvas' });
    }
};
