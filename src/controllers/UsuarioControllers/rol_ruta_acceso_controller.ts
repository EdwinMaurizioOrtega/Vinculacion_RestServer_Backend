import type { Request, Response } from 'express';
import { Op } from 'sequelize';
import RolRutaAcceso from '../../models/UsuarioModels/rol_ruta_acceso_models.js';

export const  getRolRutasAcceso = async (req: Request, res: Response) => {
    const { limit = '10', page = '1', id_rol, url_ruta, nombre_vista, visible_menu, activo } = req.query;
    const limitN = Number(limit);
    const offsetN = (Number(page) - 1) * limitN;

    try {
        const whereClause: any = {};
        if (id_rol) whereClause.id_rol = Number(id_rol);
        if (url_ruta) whereClause.url_ruta = { [Op.like]: `%${url_ruta}%` };
        if (nombre_vista) whereClause.nombre_vista = { [Op.like]: `%${nombre_vista}%` };
        if (visible_menu !== undefined) whereClause.visible_menu = visible_menu === 'true' || visible_menu === '1';
        if (activo !== undefined) whereClause.activo = activo === 'true' || activo === '1';

        const { count, rows } = await (RolRutaAcceso as any).findAndCountAll({
            where: whereClause,
            limit: limitN,
            offset: offsetN,
            order: [['orden', 'ASC'], ['nombre_vista', 'ASC']]
        });

        res.json({ ok: true, msg: 'Lista de accesos por rol obtenida con éxito', total: count, rol_rutas: rows });
    } catch (error) {
        res.status(500).json({ ok: false, msg: 'Error interno en el servidor', error: String(error) });
    }
};

export const getRolRutaAccesoById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const registro = await (RolRutaAcceso as any).findByPk(Number(id));
        if (!registro) return res.status(404).json({ ok: false, msg: `No se encontró el ID ${id}` });
        res.json({ ok: true, msg: 'Encontrado con éxito', rol_ruta: registro });
    } catch (error) {
        res.status(500).json({ ok: false, error: String(error) });
    }
};

export const createRolRutaAcceso = async (req: Request, res: Response) => {
    const { id_rol, url_ruta, nombre_vista, icono, orden, visible_menu, activo } = req.body;
    try {
        const nuevoRegistro = await (RolRutaAcceso as any).create({
            id_rol: Number(id_rol), url_ruta: String(url_ruta).trim(), nombre_vista: String(nombre_vista).trim(),
            icono: icono ? String(icono).trim() : null, orden: orden !== undefined ? Number(orden) : 0,
            visible_menu: visible_menu !== undefined ? (visible_menu === true || visible_menu === 1 || visible_menu === 'true') : true,
            activo: activo !== undefined ? (activo === true || activo === 1 || activo === 'true') : true
        });
        res.status(201).json({ ok: true, msg: 'Creado con éxito', rol_ruta: nuevoRegistro });
    } catch (error) {
        res.status(400).json({ ok: false, error: String(error) });
    }
};

export const updateRolRutaAcceso = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { id_rol, url_ruta, nombre_vista, icono, orden, visible_menu, activo } = req.body;
    try {
        const registro = await (RolRutaAcceso as any).findByPk(Number(id));
        if (!registro) return res.status(404).json({ ok: false, msg: `No existe el ID ${id}` });
        
        const camposAActualizar: any = {};
        if (id_rol !== undefined) camposAActualizar.id_rol = Number(id_rol);
        if (url_ruta !== undefined) camposAActualizar.url_ruta = String(url_ruta).trim();
        if (nombre_vista !== undefined) camposAActualizar.nombre_vista = String(nombre_vista).trim();
        if (icono !== undefined) camposAActualizar.icono = icono ? String(icono).trim() : null;
        if (orden !== undefined) camposAActualizar.orden = Number(orden);
        if (visible_menu !== undefined) camposAActualizar.visible_menu = (visible_menu === true || visible_menu === 1 || visible_menu === 'true');
        if (activo !== undefined) camposAActualizar.activo = (activo === true || activo === 1 || activo === 'true');

        await registro.update(camposAActualizar);
        res.json({ ok: true, msg: 'Modificado correctamente', rol_ruta: registro });
    } catch (error) {
        res.status(400).json({ ok: false, error: String(error) });
    }
};

export const deleteRolRutaAcceso = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const registro = await (RolRutaAcceso as any).findByPk(Number(id));
        if (!registro) return res.status(404).json({ ok: false, msg: `No existe el ID ${id}` });
        await registro.destroy();
        res.json({ ok: true, msg: 'Eliminado con éxito' });
    } catch (error) {
        res.status(500).json({ ok: false, error: String(error) });
    }
};