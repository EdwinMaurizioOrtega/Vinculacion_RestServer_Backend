import type { Request, Response } from 'express';
import CatGrupoSeccion from '../../models/CatModelsNuevos/cat_grupo_seccion_models.js';

export const get_cat_grupo_seccion = async (req: Request, res: Response) => {
    try {
        const data = await CatGrupoSeccion.findAll({
            where: { activo: true },
            attributes: ["id", "codigo", "descripcion", "orden", "activo"],
            order: [['orden', 'ASC']]
        });

        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener cat_grupo_seccion' });
    }
};
