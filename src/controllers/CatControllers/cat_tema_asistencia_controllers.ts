import type{ Request, Response } from 'express';
import CatTemaAsistencia from '../../models/CatModels/cat_tema_asistencia_models.js';

export const get_cat_tema_asistencia = async (req: Request, res: Response): Promise<Response> => {
    const { id_area } = req.query; // Permite filtrar por área: /api/cattemaasistencia?id_area=1
    
    try {
        const whereClause: any = { activo: 1 };
        if (id_area) {
            whereClause.id_area = id_area;
        }

        const temas = await CatTemaAsistencia.findAll({ where: whereClause });

        return res.status(200).json({
            total: temas.length,
            data: temas
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener temas de asistencia' });
    }
};