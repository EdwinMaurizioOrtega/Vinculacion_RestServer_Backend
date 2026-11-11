import type{ Request, Response } from 'express';
import CatEstadoCivil from '../../models/CatModels/cat_estado_civil_models.js';


export const get_cat_estado_civil = async (req: Request, res: Response) => {
    try {
        const estados = await CatEstadoCivil.findAll({
            where: { activo: true },
            attributes: ['id', 'descripcion', 'activo']
        });

        return res.status(200).json({
            total: estados.length,
            data: estados
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener estados civiles' });
    }
};