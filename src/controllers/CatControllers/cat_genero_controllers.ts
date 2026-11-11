import type{ Request, Response } from 'express';
import CatGenero from '../../models/CatModels/cat_genero_models.js';


export const get_cat_genero = async (req: Request, res: Response) => {
    try {
        const generos = await CatGenero.findAll({
            where: { activo: true },
            attributes: ['id', 'descripcion', 'activo']
        });

        return res.status(200).json({
            total: generos.length,
            data: generos
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtenir els gèneres' });
    }
};