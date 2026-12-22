import type { Request, Response } from 'express';
import UsuarioRol from '../../models/UsuarioModels/usuario_rol_models.js';
import { esAdministrador } from '../../midelleware/validarAdmin.js';

export const getUsuarioRoles = async (req: Request, res: Response) => {
    try {
        const idUsuario = Number((req as any).usuario?.id);
        if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
            return res.status(401).json({ msg: 'Token de usuario no válido' });
        }
        // El login del frontend consulta esta ruta para obtener el rol propio.
        // Solo un administrador puede ver las asignaciones de todos.
        const administrador = await esAdministrador(idUsuario);
        const roles = await UsuarioRol.findAll(administrador ? {} : { where: { id_usuario: idUsuario } });
        res.json({
            msg: 'Lista de asignaciones de roles obtenida con éxito',
            data: roles
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno en el servidor al obtener las asignaciones',
            error: String(error)
        });
    }
};

export const getUsuarioRolById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const rol = await UsuarioRol.findByPk(id as string);
        if (!rol) {
            return res.status(404).json({
                msg: `No se encontró ninguna asignación con el ID ${id}`
            });
        }
        const idUsuario = Number((req as any).usuario?.id);
        if (Number(rol.get('id_usuario')) !== idUsuario && !await esAdministrador(idUsuario)) {
            return res.status(403).json({ msg: 'No tiene permiso para consultar esta asignación' });
        }
        res.json({
            msg: 'Asignación de rol encontrada',
            data: rol
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno en el servidor al buscar la asignación',
            error: String(error)
        });
    }
};

export const createUsuarioRol = async (req: Request, res: Response) => {
    const { body } = req;
    try {
        const nuevoRol = await UsuarioRol.create(body);
        res.status(201).json({
            msg: 'Asignación de rol creada de manera exitosa',
            data: nuevoRol
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno al intentar registrar la asignación',
            error: String(error)
        });
    }
};

export const updateUsuarioRol = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { body } = req;
    try {
        const rol = await UsuarioRol.findByPk(id as string);
        if (!rol) {
            return res.status(404).json({
                msg: `Imposible actualizar. No existe una asignación con el ID ${id}`
            });
        }
        await rol.update(body);
        res.json({
            msg: 'Asignación de rol actualizada correctamente',
            data: rol
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno en el servidor al actualizar el registro',
            error: String(error)
        });
    }
};

export const deleteUsuarioRol = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const rol = await UsuarioRol.findByPk(id as string);
        if (!rol) {
            return res.status(404).json({
                msg: `Imposible eliminar. No existe una asignación con el ID ${id}`
            });
        }
        await rol.destroy();
        res.json({
            msg: 'Asignación de rol eliminada físicamente del sistema',
            data: rol
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno al intentar eliminar la asignación de la base de datos',
            error: String(error)
        });
    }
};
