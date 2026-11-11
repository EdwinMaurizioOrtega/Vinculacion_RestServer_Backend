import type { Request, Response } from 'express';
import MnProyeccionSupuestos from '../../models/ModeloDeNegocioModels/mn_proyeccion_supuestos_models.js';

// Obtiene la sección 1:1 asociada a un modelo de negocio
export const get_mn_proyeccion_supuestos = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    try {
        const data = await MnProyeccionSupuestos.findOne({ where: { id_modelo } });
        if (!data) {
            return res.status(404).json({ ok: false, msg: 'No existe información registrada para este modelo' });
        }
        return res.status(200).json({ ok: true, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al consultar mn_proyeccion_supuestos' });
    }
};

// Crea o actualiza (upsert) la sección 1:1 de un modelo de negocio
export const upsert_mn_proyeccion_supuestos = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    const { precio, costos_fijos, crecimiento, start_units, var_ratio, margen, aumento_anual_cfijos } = req.body;

    // Fallback: si el frontend aún no envía este campo, no queda undefined
    const aumento = aumento_anual_cfijos ?? 0;

    try {
        const existente = await MnProyeccionSupuestos.findOne({ where: { id_modelo } });

        if (existente) {
            await existente.update({
                precio,
                costos_fijos,
                crecimiento,
                start_units,
                var_ratio,
                margen,
                aumento_anual_cfijos: aumento
            });
            return res.status(200).json({ ok: true, msg: 'Sección actualizada correctamente', data: existente });
        }

        const nuevo = await MnProyeccionSupuestos.create({
            id_modelo,
            precio,
            costos_fijos,
            crecimiento,
            start_units,
            var_ratio,
            margen,
            aumento_anual_cfijos: aumento
        });
        return res.status(201).json({ ok: true, msg: 'Sección registrada correctamente', data: nuevo });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al guardar mn_proyeccion_supuestos', error: error.message });
    }
};