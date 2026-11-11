import type { Request, Response } from 'express';
import CatTipoServicioFijo from '../../models/CatModelsNuevos/cat_tipo_servicio_fijo_models.js';

export const get_cat_tipo_servicio_fijo = async (req: Request, res: Response) => {
    try {
        const data = await CatTipoServicioFijo.findAll({
            where: { activo: true },
            attributes: ["id", "descripcion", "activo"]
        });

        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener cat_tipo_servicio_fijo' });
    }
};
