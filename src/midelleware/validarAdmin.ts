import type { NextFunction, Request, Response } from 'express';
import { Op } from 'sequelize';
import Usuario from '../models/UsuarioModels/usuariosModels.js';
import UsuarioRol from '../models/UsuarioModels/usuario_rol_models.js';
import CatRol from '../models/CatModels/cat_rol_models.js';
import CatEstadoUsuario from '../models/UsuarioModels/cat_estado_usuario_models.js';

// Siempre consulta los permisos actuales: un JWT emitido antes de retirar un rol
// no debe conservar acceso administrativo.
export const esAdministrador = async (idUsuario: number): Promise<boolean> => {
    const usuario = await Usuario.findByPk(idUsuario);
    if (!usuario || !usuario.get('activo')) return false;

    const estado = await CatEstadoUsuario.findByPk(usuario.get('id_estado') as number);
    if (!estado || estado.get('codigo') !== 'ACTIVO' || !estado.get('activo')) return false;

    const hoy = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Guayaquil', year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
    const iniciaUsuario = usuario.get('fecha_vigencia_desde') as string | null;
    const venceUsuario = usuario.get('fecha_vigencia_hasta') as string | null;
    if ((iniciaUsuario && iniciaUsuario > hoy) || (venceUsuario && venceUsuario < hoy)) return false;

    const asignaciones = await UsuarioRol.findAll({
        where: {
            id_usuario: idUsuario,
            activo: 1,
            fecha_asignacion: { [Op.lte]: hoy },
            [Op.or]: [
                { fecha_expiracion: null },
                { fecha_expiracion: { [Op.gte]: hoy } }
            ]
        }
    });
    const idsRol = asignaciones.map(asignacion => asignacion.get('id_rol') as number);
    if (idsRol.length === 0) return false;

    const rolAdmin = await CatRol.findOne({
        where: { id: { [Op.in]: idsRol }, activo: true, es_admin: true }
    });
    return Boolean(rolAdmin);
};

export const validarAdmin = async (req: Request, res: Response, next: NextFunction) => {
    const idUsuario = Number((req as any).usuario?.id);
    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
        return res.status(401).json({ msg: 'Token de usuario no válido' });
    }

    try {
        if (!await esAdministrador(idUsuario)) {
            return res.status(403).json({ msg: 'No tiene permisos de administrador' });
        }
        next();
    } catch (error) {
        console.error('Error al verificar permisos administrativos:', error);
        return res.status(500).json({ msg: 'Error al verificar permisos' });
    }
};
