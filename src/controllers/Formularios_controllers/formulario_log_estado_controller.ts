import type{ Request, Response } from 'express';
import FormularioLogEstado from '../../models/Formularios_models/formulario_log_estado_models.js';

// DTO para asegurar integridad de los logs
interface LogAttributes {
    id_formulario_asist: number;
    id_estado_anterior: number;
    id_estado_nuevo: number;
    notas?: string;
    usuario_registro?: string;
}

export const getLogsEstado = async (_req: Request, res: Response) => {
    try {
        const logs = await FormularioLogEstado.findAll({ order: [['fecha_registro', 'DESC']] });
        return res.status(200).json({ ok: true, data: logs });
    } catch (error) {
        console.error('Error en getLogsEstado:', error);
        return res.status(500).json({ ok: false, msg: 'Error al consultar la bitácora.' });
    }
};

export const getLogEstadoById = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    try {
        const log = await FormularioLogEstado.findByPk(id);
        if (!log) {
            return res.status(404).json({ ok: false, msg: 'Registro de bitácora no encontrado.' });
        }
        return res.status(200).json({ ok: true, data: log });
    } catch (error) {
        console.error('Error en getLogEstadoById:', error);
        return res.status(500).json({ ok: false, msg: 'Error al procesar la solicitud.' });
    }
};

export const createLogEstado = async (req: Request, res: Response) => {
    const { id_formulario_asist, id_estado_anterior, id_estado_nuevo, notas, usuario_registro }: LogAttributes = req.body;
    
    try {
        const nuevoLog = await FormularioLogEstado.create({
            id_formulario_asist, id_estado_anterior, id_estado_nuevo, notas, usuario_registro
        });
        return res.status(201).json({ ok: true, msg: 'Registro en bitácora creado.', data: nuevoLog });
    } catch (error) {
        console.error('Error en createLogEstado:', error);
        return res.status(500).json({ ok: false, msg: 'Error al insertar en la bitácora.' });
    }
};