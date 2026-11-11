import type{ Request, Response } from 'express';
import { Op } from 'sequelize';
import FormularioAsistRequerimiento from '../../models/Formularios_models/formulario_asist_requerimiento.js';

// GET: Búsqueda flexible
export const getRequerimientos = async (req: Request, res: Response) => {
    const { id, id_formulario_asist, requerimiento } = req.query;
    
    const where: any = {};
    if (id) where.id = id;
    if (id_formulario_asist) where.id_formulario_asist = id_formulario_asist;
    if (requerimiento) where.requerimiento = { [Op.like]: `%${requerimiento}%` };

    const data = await FormularioAsistRequerimiento.findAll({ where });
    res.json({ ok: true, data });
};

// POST: Crear cuidando la pareja única
export const agregarRequerimiento = async (req: Request, res: Response) => {
    const { id_formulario_asist, id_tema, requerimiento } = req.body;

    try {
        const existe = await FormularioAsistRequerimiento.findOne({ 
            where: { id_formulario_asist, id_tema } 
        });

        if (existe) {
            return res.status(409).json({ ok: false, msg: 'Este tema ya fue asignado a este formulario.' });
        }

        const nuevo = await FormularioAsistRequerimiento.create({ id_formulario_asist, id_tema, requerimiento });
        res.status(201).json({ ok: true, data: nuevo });
    } catch (e: any) {
        res.status(500).json({ ok: false, msg: 'Error al registrar', error: e.message });
    }
};

// PUT: Actualizar evitando duplicar otra pareja existente
export const actualizarRequerimiento = async (req: Request, res: Response) => {
    const  id  = Number(req.params.id);
    const { id_formulario_asist, id_tema, requerimiento } = req.body;

    try {
        const item = await FormularioAsistRequerimiento.findByPk(id);
        if (!item) return res.status(404).json({ ok: false, msg: 'No encontrado' });

        // Si intentan cambiar a una pareja (form + tema) que ya existe en otro registro
        if (id_formulario_asist || id_tema) {
            const duplicado = await FormularioAsistRequerimiento.findOne({
                where: {
                    id_formulario_asist: id_formulario_asist || item.getDataValue('id_formulario_asist'),
                    id_tema: id_tema || item.getDataValue('id_tema'),
                    id: { [Op.ne]: id }
                }
            });
            if (duplicado) return res.status(409).json({ ok: false, msg: 'Esa combinación ya existe en otro registro.' });
        }

        await item.update({ id_formulario_asist, id_tema, requerimiento });
        res.json({ ok: true, msg: 'Actualizado exitosamente' });
    } catch (e: any) {
        res.status(500).json({ ok: false, msg: 'Error al actualizar', error: e.message });
    }
};

export const eliminarRequerimiento = async (req: Request, res: Response) => {
    const { id } = req.params;
    const eliminado = await FormularioAsistRequerimiento.destroy({ where: { id } });
    eliminado ? res.json({ ok: true, msg: 'Eliminado' }) : res.status(404).json({ ok: false, msg: 'No encontrado' });
};