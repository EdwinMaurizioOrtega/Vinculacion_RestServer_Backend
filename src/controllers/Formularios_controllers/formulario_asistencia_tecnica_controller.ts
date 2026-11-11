import type{ Request, Response } from 'express';
import FormularioAsistenciaTecnica from '../../models/Formularios_models/formulario_asistencia_tecnica_models.js';

// Definimos una interfaz para los datos permitidos
interface FormularioAttributes {
    id_emprendedor: number;
    fecha_formulario: Date;
    nombre_emprendimiento?: string;
    id_situacion: number;
    tasa_cancelada?: number;
    firma_solicitante?: number;
    notas?: string;
    usuario_registro?: string;
}

export const getFormulariosAsistencia = async (_req: Request, res: Response) => {
    try {
        const formularios = await FormularioAsistenciaTecnica.findAll();
        return res.status(200).json({ ok: true, data: formularios });
    } catch (error) {
        console.error('Error en getFormulariosAsistencia:', error);
        return res.status(500).json({ ok: false, msg: 'Error al consultar los registros.' });
    }
};

export const getFormularioAsistenciaById = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    try {
        const formulario = await FormularioAsistenciaTecnica.findByPk(id);
        if (!formulario) {
            return res.status(404).json({ ok: false, msg: `Formulario con ID ${id} no encontrado.` });
        }
        return res.status(200).json({ ok: true, data: formulario });
    } catch (error) {
        console.error('Error en getFormularioAsistenciaById:', error);
        return res.status(500).json({ ok: false, msg: 'Error al procesar la solicitud.' });
    }
};

export const createFormularioAsistencia = async (req: Request, res: Response) => {
    // PROTECCIÓN: Solo destructuramos lo permitido, ignoramos campos sensibles como ID o fechas automáticas
    const { id_emprendedor, fecha_formulario, nombre_emprendimiento, id_situacion, tasa_cancelada, firma_solicitante, notas, usuario_registro }: FormularioAttributes = req.body;
    
    try {
        const nuevoFormulario = await FormularioAsistenciaTecnica.create({
            id_emprendedor, fecha_formulario, nombre_emprendimiento, id_situacion, 
            tasa_cancelada, firma_solicitante, notas, usuario_registro
        });
        return res.status(201).json({ ok: true, msg: 'Registro creado con éxito.', data: nuevoFormulario });
    } catch (error) {
        console.error('Error en createFormularioAsistencia:', error);
        return res.status(500).json({ ok: false, msg: 'Error al intentar registrar el formulario.' });
    }
};

export const updateFormularioAsistencia = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    // PROTECCIÓN: Solo permitimos actualizar campos específicos
    const { nombre_emprendimiento, id_situacion, tasa_cancelada, firma_solicitante, notas }: FormularioAttributes = req.body;
    
    try {
        const formulario = await FormularioAsistenciaTecnica.findByPk(id);
        if (!formulario) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado para actualizar.' });
        }
        
        await formulario.update({ nombre_emprendimiento, id_situacion, tasa_cancelada, firma_solicitante, notas });
        return res.status(200).json({ ok: true, msg: 'Registro actualizado correctamente.', data: formulario });
    } catch (error) {
        console.error('Error en updateFormularioAsistencia:', error);
        return res.status(500).json({ ok: false, msg: 'Error al actualizar el registro.' });
    }
};

export const deleteFormularioAsistencia = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    try {
        const formulario = await FormularioAsistenciaTecnica.findByPk(id);
        if (!formulario) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado para eliminar.' });
        }
        
        await formulario.destroy();
        return res.status(200).json({ ok: true, msg: 'Registro eliminado físicamente.' });
    } catch (error) {
        console.error('Error en deleteFormularioAsistencia:', error);
        return res.status(500).json({ ok: false, msg: 'Error al eliminar el registro.' });
    }
};