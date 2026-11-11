import type{ Request, Response } from 'express';
import CatOcupacion from '../../models/CatModels/cat_ocupacion_models.js';


export const get_cat_ocupacion = async (req: Request, res: Response): Promise<Response> => {
    try {
        const ocupaciones = await CatOcupacion.findAll({
            where: { activo: true },
            attributes: ['id', 'descripcion', 'activo']
        });

        return res.status(200).json({
            total: ocupaciones.length,
            data: ocupaciones
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener ocupaciones' });
    }
};