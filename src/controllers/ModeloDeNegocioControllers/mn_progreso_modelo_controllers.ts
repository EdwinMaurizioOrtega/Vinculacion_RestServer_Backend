import type { Request, Response } from 'express';
import MnProgresoModelo from '../../models/ModeloDeNegocioModels/mn_progreso_modelo_models.js';

// Lista los 16 pasos de progreso de un modelo (creados automáticamente por trigger)
export const get_mn_progreso_modelo_by_modelo = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    try {
        const data = await MnProgresoModelo.findAll({
            where: { id_modelo },
            order: [['paso_numero', 'ASC']]
        });
        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener el progreso del modelo' });
    }
};

// Marca un paso como guardado (estado = 1) o no guardado (estado = 0)
export const actualizar_mn_progreso_modelo = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    const { estado, id_usuario_guardado } = req.body;
    const usuario = (req as any).usuario;

    try {
        const paso = await MnProgresoModelo.findByPk(id);
        if (!paso) return res.status(404).json({ ok: false, msg: 'Paso no encontrado' });

        await paso.update({
            estado: !!estado,
            fecha_guardado: new Date(),
            id_usuario_guardado: id_usuario_guardado ?? usuario?.id ?? null
        });

        return res.status(200).json({ ok: true, msg: 'Progreso actualizado', data: paso });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al actualizar el progreso', error: error.message });
    }
};
