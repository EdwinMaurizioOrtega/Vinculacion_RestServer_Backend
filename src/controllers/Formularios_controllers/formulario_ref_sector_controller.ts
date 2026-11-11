import type { Request, Response } from 'express';
import FormularioRefSector from '../../models/Formularios_models/formulario_ref_sector_models.js';


// GET todos
export const getFormulariosRefSector = async (req: Request, res: Response) => {
    const { limit = '10', page = '1', id_formulario_ref } = req.query;
    const limitN = Number(limit);
    const offsetN = (Number(page) - 1) * limitN;
 
    try {
        const whereClause = id_formulario_ref
            ? { id_formulario_ref: Number(id_formulario_ref) }
            : {};
 
        const { count, rows } = await FormularioRefSector.findAndCountAll({
            where: whereClause,
            limit: limitN,
            offset: offsetN
        });
 
        res.json({ ok: true, total: count, formularios_ref_sector: rows });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error en base de datos', error: e });
    }
};
 
// GET por ID
export const getFormularioRefSectorById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const registro = await FormularioRefSector.findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });
        }
        res.json({ ok: true, formulario_ref_sector: registro });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error en base de datos', error: e });
    }
};
 
// POST crear
export const crearFormularioRefSector = async (req: Request, res: Response) => {
    try {
        const nuevo = await FormularioRefSector.create(req.body);
        res.status(201).json({ ok: true, formulario_ref_sector: nuevo });
    } catch (e) {
        res.status(400).json({ ok: false, msg: 'Error al registrar', error: e });
    }
};
 
// PUT actualizar
export const actualizarFormularioRefSector = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const registro = await FormularioRefSector.findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });
        }
        await registro.update(req.body);
        res.json({ ok: true, formulario_ref_sector: registro });
    } catch (e) {
        res.status(400).json({ ok: false, msg: 'Error al actualizar', error: e });
    }
};
 
// DELETE eliminar
export const eliminarFormularioRefSector = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
        const registro = await FormularioRefSector.findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });
        }
        await registro.destroy();
        res.json({ ok: true, msg: 'Registro eliminado correctamente' });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error al eliminar', error: e });
    }
};