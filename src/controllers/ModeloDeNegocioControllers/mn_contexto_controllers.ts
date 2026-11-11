import type { Request, Response } from 'express';
import MnContexto from '../../models/ModeloDeNegocioModels/mn_contexto_models.js';

// Obtiene la sección 1:1 asociada a un modelo de negocio
export const get_mn_contexto = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    try {
        const data = await MnContexto.findOne({ where: { id_modelo } });
        if (!data) {
            return res.status(404).json({ ok: false, msg: 'No existe información registrada para este modelo' });
        }
        return res.status(200).json({ ok: true, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al consultar mn_contexto' });
    }
};

// Crea o actualiza (upsert) la sección 1:1 de un modelo de negocio
export const upsert_mn_contexto = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    const { antecedentes, justificacion, impacto, objetivo_general } = req.body;

    try {
        const existente = await MnContexto.findOne({ where: { id_modelo } });

        if (existente) {
            await existente.update({ antecedentes,
            justificacion,
            impacto,
            objetivo_general });
            return res.status(200).json({ ok: true, msg: 'Sección actualizada correctamente', data: existente });
        }

        const nuevo = await MnContexto.create({ id_modelo, antecedentes,
            justificacion,
            impacto,
            objetivo_general });
        return res.status(201).json({ ok: true, msg: 'Sección registrada correctamente', data: nuevo });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al guardar mn_contexto', error: error.message });
    }
};
