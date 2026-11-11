import type { Request, Response } from 'express';
import MnCostoVariable from '../../models/ModeloDeNegocioModels/mn_costo_variable_models.js';

// Lista todos los registros asociados a un modelo de negocio
export const get_mn_costo_variable_by_modelo = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    try {
        const data = await MnCostoVariable.findAll({ where: { id_modelo } });
        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener mn_costo_variable' });
    }
};

// Crea un nuevo registro asociado a un modelo de negocio
export const crear_mn_costo_variable = async (req: Request, res: Response) => {
    const id_modelo = Number(req.params.id_modelo);
    if (isNaN(id_modelo)) return res.status(400).json({ ok: false, msg: 'id_modelo inválido' });

    const { id_categoria, descripcion, cantidad, id_unidad, costo_unitario } = req.body;

    try {
        const nuevo = await MnCostoVariable.create({
            id_modelo,
            id_categoria,
            descripcion,
            cantidad,
            id_unidad,
            costo_unitario
        });
        return res.status(201).json({ ok: true, msg: 'Registro creado exitosamente', data: nuevo });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al crear registro', error: error.message });
    }
};

// Actualiza un registro existente por su ID
export const actualizar_mn_costo_variable = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    try {
        const registro = await MnCostoVariable.findByPk(id);
        if (!registro) return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });

        await registro.update(req.body);
        return res.status(200).json({ ok: true, msg: 'Registro actualizado exitosamente', data: registro });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al actualizar registro', error: error.message });
    }
};

// Elimina un registro por su ID (eliminación física — son ítems de detalle, no catálogos)
export const eliminar_mn_costo_variable = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    try {
        const registro = await MnCostoVariable.findByPk(id);
        if (!registro) return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });

        await registro.destroy();
        return res.status(200).json({ ok: true, msg: 'Registro eliminado exitosamente' });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al eliminar registro', error: error.message });
    }
};
