import type{ Request, Response } from 'express';
import CatEstadoEmprendedor from '../../models/CatModels/cat_estado_emprendedor_models.js';


export const get_cat_estado_emprendedor = async (req: Request, res: Response) => {
    try {
        const estados = await CatEstadoEmprendedor.findAll({
            where: { activo: true },
            order: [['orden', 'ASC']] // Es vital respetar el campo 'orden'
        });

        return res.status(200).json({
            total: estados.length,
            data: estados
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener estados de emprendedor' });
    }
};