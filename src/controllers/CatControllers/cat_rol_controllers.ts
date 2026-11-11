import type{ Request, Response } from 'express';
import CatRol from '../../models/CatModels/cat_rol_models.js';


export const get_cat_rol = async (req: Request, res: Response) => {
    try {
        const roles = await CatRol.findAll({
            where: { activo: true }
        });

        return res.status(200).json({
            total: roles.length,
            data: roles
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener roles' });
    }
};