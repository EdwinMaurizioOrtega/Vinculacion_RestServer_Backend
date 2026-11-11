import type{ Request, Response } from 'express';
import CatAreaAsistencia from '../../models/CatModels/cat_area_asistencia_models.js';


export const get_cat_area_asistencia = async (req: Request, res: Response) => {
    try {
        const areas = await CatAreaAsistencia.findAll({
            where: { activo: true },
            attributes: ['id', 'descripcion', 'activo']
        });

        return res.status(200).json({
            total: areas.length,
            data: areas
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener áreas de asistencia' });
    }
};