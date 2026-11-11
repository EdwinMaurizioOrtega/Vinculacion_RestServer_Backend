import type{ Request, Response } from 'express';
import CatTipoOferta from '../../models/CatModels/cat_tipo_oferta_models.js';

export const get_cat_tipo_oferta = async (req: Request, res: Response): Promise<Response> => {
    try {
        const ofertas = await CatTipoOferta.findAll({
            where: { activo: 1 }
        });

        return res.status(200).json({
            total: ofertas.length,
            data: ofertas
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al obtener tipos de oferta' });
    }
};