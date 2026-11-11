import type { Request, Response } from 'express';
import MnPropuestaProducto from '../../models/ModeloDeNegocioModels/mn_propuesta_producto_models.js';

// Lista todos los productos de una propuesta de valor
export const get_mn_propuesta_producto_by_propuesta = async (req: Request, res: Response) => {
    const id_propuesta = Number(req.params.id_propuesta);
    if (isNaN(id_propuesta)) return res.status(400).json({ ok: false, msg: 'id_propuesta inválido' });

    try {
        const data = await MnPropuestaProducto.findAll({ where: { id_propuesta } });
        return res.status(200).json({ ok: true, total: data.length, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener productos' });
    }
};

export const get_mn_propuesta_producto_by_codigo = async (req: Request, res: Response) => {
    const codigo_producto = req.params.codigo_producto as string;

    try {
        const data = await MnPropuestaProducto.findByPk(codigo_producto);
        if (!data) return res.status(404).json({ ok: false, msg: 'Producto no encontrado' });
        return res.status(200).json({ ok: true, data });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al consultar el producto' });
    }
};

export const crear_mn_propuesta_producto = async (req: Request, res: Response) => {
    const { codigo_producto, id_propuesta, nombre, imagen } = req.body;

    if (!codigo_producto) {
        return res.status(400).json({ ok: false, msg: 'codigo_producto es obligatorio' });
    }

    try {
        const existe = await MnPropuestaProducto.findByPk(codigo_producto);
        if (existe) {
            return res.status(409).json({ ok: false, msg: 'Ya existe un producto con ese código' });
        }

        const nuevo = await MnPropuestaProducto.create({
            codigo_producto,
            id_propuesta,
            nombre,
            imagen
        });
        return res.status(201).json({ ok: true, msg: 'Producto creado exitosamente', data: nuevo });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al crear el producto', error: error.message });
    }
};

export const actualizar_mn_propuesta_producto = async (req: Request, res: Response) => {
    const codigo_producto = req.params.codigo_producto as string;

    try {
        const registro = await MnPropuestaProducto.findByPk(codigo_producto);
        if (!registro) return res.status(404).json({ ok: false, msg: 'Producto no encontrado' });

        await registro.update(req.body);
        return res.status(200).json({ ok: true, msg: 'Producto actualizado exitosamente', data: registro });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al actualizar el producto', error: error.message });
    }
};

export const eliminar_mn_propuesta_producto = async (req: Request, res: Response) => {
    const codigo_producto = req.params.codigo_producto as string;

    try {
        const registro = await MnPropuestaProducto.findByPk(codigo_producto);
        if (!registro) return res.status(404).json({ ok: false, msg: 'Producto no encontrado' });

        await registro.destroy();
        return res.status(200).json({ ok: true, msg: 'Producto eliminado exitosamente' });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al eliminar el producto', error: error.message });
    }
};
