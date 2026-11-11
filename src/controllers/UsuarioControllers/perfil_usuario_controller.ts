import type { Request, Response } from 'express';
import PerfilUsuario from '../../models/UsuarioModels/perfil_usuario.js';

export const getPerfiles = async (req: Request, res: Response) => {
    try {
        const perfiles = await PerfilUsuario.findAll();
        res.json({
            msg: 'Lista de perfiles de usuario obtenida con éxito',
            data: perfiles
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno en el servidor al obtener los perfiles',
            error: String(error)
        });
    }
};

export const getPerfilById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const perfil = await PerfilUsuario.findByPk(id as string);
        if (!perfil) {
            return res.status(404).json({
                msg: `No se encontró ningún perfil con el ID ${id}`
            });
        }
        res.json({
            msg: 'Perfil de usuario encontrado',
            data: perfil
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno en el servidor al buscar el perfil',
            error: String(error)
        });
    }
};

export const createPerfil = async (req: Request, res: Response) => {
    const { body } = req;
    try {
        const nuevoPerfil = await PerfilUsuario.create(body);
        res.status(201).json({
            msg: 'Perfil de usuario creado de manera exitosa',
            data: nuevoPerfil
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno al intentar registrar el perfil. Revisa que el id_usuario no exista ya.',
            error: String(error)
        });
    }
};

export const updatePerfil = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { body } = req;
    try {
        const perfil = await PerfilUsuario.findByPk(id as string);
        if (!perfil) {
            return res.status(404).json({
                msg: `Imposible actualizar. No existe un perfil con el ID ${id}`
            });
        }

        // Actualizamos la fecha para dejar registro de la modificación
        body.fecha_actualizacion = new Date();

        await perfil.update(body);
        res.json({
            msg: 'Perfil de usuario actualizado correctamente',
            data: perfil
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno en el servidor al actualizar el registro',
            error: String(error)
        });
    }
};

export const deletePerfil = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const perfil = await PerfilUsuario.findByPk(id as string);
        if (!perfil) {
            return res.status(404).json({
                msg: `Imposible eliminar. No existe un perfil con el ID ${id}`
            });
        }
        await perfil.destroy();
        res.json({
            msg: 'Perfil de usuario eliminado físicamente del sistema',
            data: perfil
        });
    } catch (error) {
        res.status(500).json({
            msg: 'Error interno al intentar eliminar el perfil de la base de datos',
            error: String(error)
        });
    }
};