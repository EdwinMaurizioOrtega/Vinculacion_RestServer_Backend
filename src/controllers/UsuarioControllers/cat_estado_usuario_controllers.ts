import type { Request, Response } from 'express';
import CatEstadoUsuario from '../../models/UsuarioModels/cat_estado_usuario_models.js';


export const get_cat_estado_usuario = async (req: Request, res: Response) => {
    try {
        const consulta = await CatEstadoUsuario.findAll({
            where: { activo: true }
        });

        return res.status(200).json({
            total: consulta.length,
            data: consulta
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener conceptos' });
    }
};