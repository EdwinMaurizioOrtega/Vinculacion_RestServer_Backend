import type { Request, Response } from 'express';
import { Op } from 'sequelize';
import ModeloNegocio from '../../models/ModeloDeNegocioModels/modelo_negocio_models.js';
import { db_Connection_MySql } from '../../Database/configDB.js';

export const getModeloNegocioById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    try {
        const modelo = await ModeloNegocio.findByPk(id);

        if (!modelo) {
            return res.status(404).json({ ok: false, msg: `No existe un modelo de negocio con el ID: ${id}` });
        }

        res.json({ ok: true, modelo });
    } catch (e) {
        console.error(e);
        res.status(500).json({ ok: false, msg: 'Error al consultar el modelo de negocio' });
    }
};

export const getModelosNegocio = async (req: Request, res: Response) => {
    const { limit = '10', page = '1', search = '', id_estado } = req.query;
    const limitN = Number(limit);
    const offsetN = (Number(page) - 1) * limitN;

    try {
        const whereClause: any = { activo: 1 };

        if (search) {
            whereClause[Op.or] = [
                { n_tramite: { [Op.like]: `%${search}%` } },
                { nombre_emprendimiento: { [Op.like]: `%${search}%` } },
                { analista: { [Op.like]: `%${search}%` } }
            ];
        }
        if (id_estado) {
            whereClause.id_estado = Number(id_estado);
        }

        const { count, rows } = await ModeloNegocio.findAndCountAll({
            where: whereClause,
            limit: limitN,
            offset: offsetN,
            order: [['fecha_registro', 'DESC']]
        });

        res.json({ ok: true, total: count, modelos: rows });
    } catch (e) {
        console.error(e);
        res.status(500).json({ ok: false, msg: 'Error en base de datos', error: e });
    }
};

export const crearModeloNegocio = async (req: Request, res: Response) => {
    const {
        n_tramite, fecha_ingreso, nombre_emprendimiento, id_sector,
        producto_linea, analista, observaciones
    } = req.body;

    const usuario = (req as any).usuario;

    if (!n_tramite || !fecha_ingreso || !nombre_emprendimiento || !id_sector || !analista) {
        return res.status(400).json({
            ok: false,
            msg: 'Campos obligatorios faltantes (n_tramite, fecha_ingreso, nombre_emprendimiento, id_sector, analista).'
        });
    }

    try {
        const existe = await ModeloNegocio.findOne({ where: { n_tramite } });
        if (existe) {
            return res.status(409).json({ ok: false, msg: 'Ya existe un modelo de negocio con ese número de trámite' });
        }

        // El estado inicial (BORRADOR) y los 16 pasos de progreso
        // se generan automáticamente vía trigger de la base de datos.
        const nuevoModelo = await ModeloNegocio.create({
            n_tramite,
            fecha_ingreso,
            nombre_emprendimiento,
            id_sector,
            producto_linea,
            analista,
            observaciones,
            id_usuario_registro: usuario?.id ?? null
        });

        res.status(201).json({ ok: true, modelo: nuevoModelo });
    } catch (e: any) {
        console.error('Error al crear modelo de negocio:', e);
        res.status(500).json({ ok: false, msg: 'Error interno del servidor', error: e.message });
    }
};

export const actualizarModeloNegocio = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    const {
        n_tramite, fecha_ingreso, nombre_emprendimiento, id_sector,
        producto_linea, analista, observaciones, activo
    } = req.body;

    try {
        const modelo = await ModeloNegocio.findByPk(id);
        if (!modelo) {
            return res.status(404).json({ ok: false, msg: 'Modelo de negocio no encontrado' });
        }

        if (n_tramite) {
            const duplicado = await ModeloNegocio.findOne({
                where: { n_tramite, id: { [Op.ne]: id } }
            });
            if (duplicado) {
                return res.status(409).json({ ok: false, msg: 'Ese número de trámite ya está registrado en otro modelo.' });
            }
        }

        const camposPermitidos = {
            n_tramite, fecha_ingreso, nombre_emprendimiento, id_sector,
            producto_linea, analista, observaciones, activo
        };

        const camposAActualizar: any = {};
        for (const [key, value] of Object.entries(camposPermitidos)) {
            if (value !== undefined) camposAActualizar[key] = value;
        }

        await modelo.update(camposAActualizar);

        res.json({ ok: true, msg: 'Modelo de negocio actualizado exitosamente' });
    } catch (e: any) {
        console.error('Error en PUT:', e);
        res.status(500).json({ ok: false, msg: 'Error al actualizar', error: e.message });
    }
};

// Cambia el estado del modelo (BORRADOR → EN_REVISION → APROBADO/RECHAZADO).
// El trigger trg_modelo_log_estado registra el cambio en modelo_log_estado
// leyendo las variables de sesión @app_usuario_id / @app_motivo_cambio / @app_ip_origen.
export const cambiarEstadoModeloNegocio = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    const { id_estado, motivo } = req.body;
    const usuario = (req as any).usuario;

    if (!id_estado) {
        return res.status(400).json({ ok: false, msg: 'id_estado es obligatorio' });
    }

    const t = await db_Connection_MySql.transaction();
    try {
        const modelo = await ModeloNegocio.findByPk(id, { transaction: t });
        if (!modelo) {
            await t.rollback();
            return res.status(404).json({ ok: false, msg: 'Modelo de negocio no encontrado' });
        }

        // Variables de sesión que lee el trigger de la base de datos
        await db_Connection_MySql.query(
            'SET @app_usuario_id = :uid, @app_motivo_cambio = :motivo, @app_ip_origen = :ip',
            {
                replacements: {
                    uid: usuario?.id ?? null,
                    motivo: motivo ?? null,
                    ip: req.ip ?? null
                },
                transaction: t
            }
        );

        await modelo.update({ id_estado }, { transaction: t });
        await t.commit();

        res.json({ ok: true, msg: 'Estado actualizado exitosamente' });
    } catch (e: any) {
        await t.rollback();
        console.error('Error al cambiar estado:', e);
        res.status(500).json({ ok: false, msg: 'Error al cambiar el estado', error: e.message });
    }
};

export const eliminarModeloNegocio = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    try {
        const modelo = await ModeloNegocio.findByPk(id);
        if (!modelo) return res.status(404).json({ ok: false, msg: 'No encontrado' });

        // Eliminación lógica
        await modelo.update({ activo: 0 });

        res.json({ ok: true, msg: `Modelo de negocio con id ${id} desactivado exitosamente` });
    } catch (e) {
        console.error(e);
        res.status(500).json({ ok: false, msg: 'Error al desactivar', error: e });
    }
};
