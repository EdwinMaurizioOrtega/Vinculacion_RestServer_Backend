import type { Request, Response } from 'express';
import FormularioReferenciaGeneral from '../../models/Formularios_models/formulario_referencia_general_models.js';

// GET todos
// filtro opcional por id_emprendedor y paginación
export const getFormulariosReferenciaGeneral = async (req: Request, res: Response) => {
    const { limit = '10', page = '1', id_emprendedor } = req.query;
    const limitN = Number(limit);
    const offsetN = (Number(page) - 1) * limitN;

    try {
        const whereClause = id_emprendedor
            ? { id_emprendedor: Number(id_emprendedor) }
            : {};

        const { count, rows } = await FormularioReferenciaGeneral.findAndCountAll({
            where: whereClause,
            limit: limitN,
            offset: offsetN
        });

        res.json({ ok: true, total: count, formularios_referencia_general: rows });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error en base de datos', error: e });
    }
};

// GET por ID
export const getFormularioReferenciaGeneralById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const registro = await FormularioReferenciaGeneral.findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });
        }
        res.json({ ok: true, formulario_referencia_general: registro });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error en base de datos', error: e });
    }
};

// POST crear
export const crearFormularioReferenciaGeneral = async (req: Request, res: Response) => {
    try {
        const nuevo = await FormularioReferenciaGeneral.create(req.body);
        res.status(201).json({ ok: true, formulario_referencia_general: nuevo });
    } catch (e) {
        res.status(400).json({ ok: false, msg: 'Error al registrar', error: e });
    }
};

// PUT actualizar
export const actualizarFormularioReferenciaGeneral = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const registro = await FormularioReferenciaGeneral.findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });
        }
        await registro.update(req.body);
        res.json({ ok: true, formulario_referencia_general: registro });
    } catch (e) {
        res.status(400).json({ ok: false, msg: 'Error al actualizar', error: e });
    }
};

// DELETE eliminar
export const eliminarFormularioReferenciaGeneral = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const registro = await FormularioReferenciaGeneral.findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });
        }
        await registro.destroy();
        res.json({ ok: true, msg: 'Registro eliminado correctamente' });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error al eliminar', error: e });
    }
};
