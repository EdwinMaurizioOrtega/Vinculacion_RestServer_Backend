import type { Request, Response } from 'express';
import MnRecursosActividades from '../../models/ModeloDeNegocioModels/mn_recursos_actividades_models.js';

// Obtiene la sección 1:1 asociada a un modelo de negocio
export const get_mn_recursos_actividades = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    try {
        const data = await MnRecursosActividades.findOne({ where: { id_modelo } });
        if (!data) {
            return res.status(404).json({ ok: false, msg: 'No existe información registrada para este modelo' });
        }
        return res.status(200).json({ ok: true, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al consultar mn_recursos_actividades' });
    }
};

// Crea o actualiza (upsert) la sección 1:1 de un modelo de negocio
export const upsert_mn_recursos_actividades = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    const { recursos_financieros, recursos_fisicos, mobiliario, local, actividades, socios } = req.body;

    try {
        const existente = await MnRecursosActividades.findOne({ where: { id_modelo } });

        if (existente) {
            await existente.update({ recursos_financieros,
            recursos_fisicos,
            mobiliario,
            local,
            actividades,
            socios });
            return res.status(200).json({ ok: true, msg: 'Sección actualizada correctamente', data: existente });
        }

        const nuevo = await MnRecursosActividades.create({ id_modelo, recursos_financieros,
            recursos_fisicos,
            mobiliario,
            local,
            actividades,
            socios });
        return res.status(201).json({ ok: true, msg: 'Sección registrada correctamente', data: nuevo });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al guardar mn_recursos_actividades', error: error.message });
    }
};
