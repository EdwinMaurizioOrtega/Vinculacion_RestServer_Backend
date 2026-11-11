import type { Request, Response } from 'express';
import { Op } from 'sequelize';
import AuditoriaAcceso from '../../models/AuditoriaModels/auditoria_acceso_models.js';

// GET: Obtener todos los eventos de auditoría (Con filtros opcionales y paginación)
export const getAuditoriaAcceso = async (req: Request, res: Response) => {
    const {
        limit = '10',
        page = '1',
        id_usuario,
        evento,
        cuenta_intento,
        desde,
        hasta
    } = req.query;

    const limitN = Number(limit);
    const offsetN = (Number(page) - 1) * limitN;

    try {
        const whereClause: any = {};

        // Filtros dinámicos basados en los parámetros de la URL
        if (id_usuario) whereClause.id_usuario = Number(id_usuario);
        if (evento) whereClause.evento = String(evento);
        if (cuenta_intento) whereClause.cuenta_intento = String(cuenta_intento);

        // Filtro por rango de fechas (fecha_evento)
        if (desde || hasta) {
            whereClause.fecha_evento = {};
            if (desde) whereClause.fecha_evento[Op.gte] = new Date(String(desde));
            if (hasta) whereClause.fecha_evento[Op.lte] = new Date(String(hasta));
        }

        // Ejecutar consulta con conteo para la paginación
        const { count, rows } = await (AuditoriaAcceso as any).findAndCountAll({
            where: whereClause,
            limit: limitN,
            offset: offsetN,
            order: [['fecha_evento', 'DESC']] // Lo más reciente primero (ideal para auditoría)
        });

        res.json({ 
            ok: true, 
            total: count, 
            auditoria_acceso: rows 
        });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error en la base de datos al obtener auditoría', error: String(e) });
    }
};

// GET: Obtener un único evento de auditoría por su ID (BIGINT mapeado como string)
export const getAuditoriaAccesoById = async (req: Request, res: Response) => {
    const { id } = req.params; // No se convierte a Number porque el ID es BIGINT
    
    try {
        const registro = await (AuditoriaAcceso as any).findByPk(id);
        if (!registro) {
            return res.status(404).json({ ok: false, msg: 'Registro de auditoría no encontrado' });
        }
        res.json({ ok: true, auditoria_acceso: registro });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error en la base de datos al buscar registro', error: String(e) });
    }
};

// POST: Registrar un nuevo evento en la bitácora (LOGIN_OK, LOGIN_FAIL, etc.)
export const crearAuditoriaAcceso = async (req: Request, res: Response) => {
    try {
        // El campo fecha_evento se genera automáticamente con el defaultValue: DataTypes.NOW del modelo
        const nuevoRegistro = await (AuditoriaAcceso as any).create(req.body);
        res.status(201).json({ ok: true, auditoria_acceso: nuevoRegistro });
    } catch (e) {
        res.status(400).json({ ok: false, msg: 'Error al registrar el evento de auditoría', error: String(e) });
    }
};