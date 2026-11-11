import type { Request, Response } from 'express';
import MnPropuestaValor from '../../models/ModeloDeNegocioModels/mn_propuesta_valor_models.js';

// Obtiene la sección 1:1 asociada a un modelo de negocio
export const get_mn_propuesta_valor = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    try {
        const data = await MnPropuestaValor.findOne({ where: { id_modelo } });
        if (!data) {
            return res.status(404).json({ ok: false, msg: 'No existe información registrada para este modelo' });
        }
        return res.status(200).json({ ok: true, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al consultar mn_propuesta_valor' });
    }
};

// Crea o actualiza (upsert) la sección 1:1 de un modelo de negocio
export const upsert_mn_propuesta_valor = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    const { propuesta_valor } = req.body;

    try {
        const existente = await MnPropuestaValor.findOne({ where: { id_modelo } });

        if (existente) {
            await existente.update({ propuesta_valor });
            return res.status(200).json({ ok: true, msg: 'Sección actualizada correctamente', data: existente });
        }

        const nuevo = await MnPropuestaValor.create({ id_modelo, propuesta_valor });
        return res.status(201).json({ ok: true, msg: 'Sección registrada correctamente', data: nuevo });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al guardar mn_propuesta_valor', error: error.message });
    }
};
