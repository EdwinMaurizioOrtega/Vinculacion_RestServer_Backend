import type { Request, Response } from 'express';
import FormularioRefInfraestructura from '../../models/Formularios_models/formulario_ref_infraestructura_models.js';

// GET todos
// filtro opcional por id_formulario_ref y paginación
export const getFormulariosRefInfraestructura = async (req: Request, res: Response) => {
    const { limit = '10', page = '1', id_formulario_ref } = req.query;
    const limitN = Number(limit);
    const offsetN = (Number(page) - 1) * limitN;

    try {
        const whereClause = id_formulario_ref
            ? { id_formulario_ref: Number(id_formulario_ref) }
            : {};

        const { count, rows } = await FormularioRefInfraestructura.findAndCountAll({
            where: whereClause,
            limit: limitN,
            offset: offsetN
        });

        res.json({ ok: true, total: count, formularios_ref_infraestructura: rows });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error en base de datos', error: e });
    }
};

// GET por ID
export const getFormularioRefInfraestructuraById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const registro = await FormularioRefInfraestructura.findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });
        }
        res.json({ ok: true, formulario_ref_infraestructura: registro });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error en base de datos', error: e });
    }
};

// POST crear
export const crearFormularioRefInfraestructura = async (req: Request, res: Response) => {
    try {
        const nuevo = await FormularioRefInfraestructura.create(req.body);
        res.status(201).json({ ok: true, formulario_ref_infraestructura: nuevo });
    } catch (e) {
        res.status(400).json({ ok: false, msg: 'Error al registrar', error: e });
    }
};

// PUT actualizar
export const actualizarFormularioRefInfraestructura = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const registro = await FormularioRefInfraestructura.findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });
        }
        await registro.update(req.body);
        res.json({ ok: true, formulario_ref_infraestructura: registro });
    } catch (e) {
        res.status(400).json({ ok: false, msg: 'Error al actualizar', error: e });
    }
};

// DELETE eliminar
export const eliminarFormularioRefInfraestructura = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const registro = await FormularioRefInfraestructura.findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });
        }
        await registro.destroy();
        res.json({ ok: true, msg: 'Registro eliminado correctamente' });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error al eliminar', error: e });
    }
};