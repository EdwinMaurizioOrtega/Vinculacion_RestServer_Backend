import type { Request, Response } from 'express';
import MnPortafolioProducto from '../../models/ModeloDeNegocioModels/mn_portafolio_producto_models.js';

// Lista el portafolio de productos de una fuente de ingreso
export const get_mn_portafolio_producto_by_fuente = async (req: Request, res: Response) => {
    const id_fuente_ingreso = Number(req.params.id_fuente_ingreso);
    if (isNaN(id_fuente_ingreso)) return res.status(400).json({ ok: false, msg: 'id_fuente_ingreso inválido' });

    try {
        const data = await MnPortafolioProducto.findAll({ where: { id_fuente_ingreso }, order: [['orden', 'ASC']] });
        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener el portafolio de productos' });
    }
};

export const crear_mn_portafolio_producto = async (req: Request, res: Response) => {
    const id_fuente_ingreso = Number(req.params.id_fuente_ingreso);
    if (isNaN(id_fuente_ingreso)) return res.status(400).json({ ok: false, msg: 'id_fuente_ingreso inválido' });

    const { codigo_producto, orden, precio, peso } = req.body;

    try {
        const nuevo = await MnPortafolioProducto.create({
            id_fuente_ingreso,
            codigo_producto,
            orden,
            precio,
            peso
        });
        return res.status(201).json({ ok: true, msg: 'Producto agregado al portafolio', data: nuevo });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al agregar producto', error: error.message });
    }
};

export const actualizar_mn_portafolio_producto = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    try {
        const registro = await MnPortafolioProducto.findByPk(id);
        if (!registro) return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });

        await registro.update(req.body);
        return res.status(200).json({ ok: true, msg: 'Registro actualizado exitosamente', data: registro });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al actualizar registro', error: error.message });
    }
};

export const eliminar_mn_portafolio_producto = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    try {
        const registro = await MnPortafolioProducto.findByPk(id);
        if (!registro) return res.status(404).json({ ok: false, msg: 'Registro no encontrado' });

        await registro.destroy();
        return res.status(200).json({ ok: true, msg: 'Registro eliminado exitosamente' });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al eliminar registro', error: error.message });
    }
};
