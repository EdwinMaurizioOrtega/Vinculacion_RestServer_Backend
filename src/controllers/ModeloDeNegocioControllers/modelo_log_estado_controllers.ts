import type { Request, Response } from 'express';
import ModeloLogEstado from '../../models/ModeloDeNegocioModels/modelo_log_estado_models.js';

// Consulta la bitácora de cambios de estado de un modelo de negocio (append-only, generada por trigger)
export const get_modelo_log_estado_by_modelo = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    try {
        const data = await ModeloLogEstado.findAll({
            where: { id_modelo },
            order: [['fecha_cambio', 'DESC']]
        });
        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener el historial de estados' });
    }
};
