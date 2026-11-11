import type { Request, Response } from 'express';
import CatEstadoModelo from '../../models/CatModelsNuevos/cat_estado_modelo_models.js';

export const get_cat_estado_modelo = async (req: Request, res: Response) => {
    try {
        const data = await CatEstadoModelo.findAll({
            where: { activo: true },
            attributes: ["id", "codigo", "descripcion", "es_terminal", "orden", "activo"],
            order: [['orden', 'ASC']]
        });

        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener cat_estado_modelo' });
    }
};
