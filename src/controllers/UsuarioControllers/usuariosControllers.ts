import type { Request, Response } from 'express';
import { Op } from 'sequelize'; // Importante para filtros complejos
import Usuario from '../../models/UsuarioModels/usuariosModels.js';
import bcrypt from 'bcryptjs'; // Importamos bcrypt
import CatEstadoUsuario from '../../models/UsuarioModels/cat_estado_usuario_models.js';


export const getUsuarios = async (req: Request, res: Response) => {
    // 1. Obtener parámetros de paginación con valores por defecto
  
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    // 2. Obtener parámetros de búsqueda (cedula, cuenta, correo, nombre, apellido)
    const { busqueda } = req.query;

    // 3. Construir filtros dinámicos
    const whereClause: any = { activo: true };

    if (busqueda) {
        whereClause[Op.or] = [
            { cuenta: { [Op.like]: `%${busqueda}%` } },
            { correo: { [Op.like]: `%${busqueda}%` } },
            { nombres: { [Op.like]: `%${busqueda}%` } },
            { apellidos: { [Op.like]: `%${busqueda}%` } }
            // Si tuvieras un campo 'cedula' en el modelo, lo añadirías aquí
        ];
    }

    try {
       
        const { count, rows } = await Usuario.findAndCountAll({
            where: whereClause,
            limit: limit,
            offset: offset,
            order: [['fecha_registro', 'DESC']] // Ordenar por los más recientes
        });

        return res.status(200).json({
            total: count,
            pages: Math.ceil(count / limit),
            currentPage: page,
            data: rows
        });
    } catch (error) {
        return res.status(500).json({ msg: 'Error al obtener usuarios', error });
    }
};

export const postUsuario = async (req: Request, res: Response) => {
    const { cuenta, correo, nombres, apellidos, contrasena, id_estado, fecha_vigencia_desde, fecha_vigencia_hasta } = req.body;

    try {
        // 1. Verificar si la cuenta o el correo YA existen en la base de datos
        const usuarioExistente = await Usuario.findOne({
            where: {
                [Op.or]: [
                    { cuenta: cuenta },
                    { correo: correo }
                ]
            }
        });

        if (usuarioExistente) {
            return res.status(409).json({ 
                msg: 'Error: El nombre de cuenta o el correo ya están registrados.' 
            });
        }

        // 2. Encriptar y crear
        const salt = bcrypt.genSaltSync(10);
        const contrasena_hash = bcrypt.hashSync(contrasena, salt);

        const nuevoUsuario = await Usuario.create({
            cuenta, correo, contrasena_hash, id_estado, 
            fecha_vigencia_desde, fecha_vigencia_hasta, 
            nombres, apellidos,
            intentos_fallidos: 0, 
            requiere_cambio_pass: false, 
            activo: true
        });

        const usuarioJson = nuevoUsuario.toJSON();
        delete usuarioJson.contrasena_hash;

        return res.status(201).json({
            msg: 'Usuario creado exitosamente',
            data: usuarioJson
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error interno del servidor.' });
    }
};

export const putUsuario = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string, 10);
    
    // Desestructuramos todos los campos que permitiremos actualizar
    const { 
        cuenta, correo, contrasena, nombres, apellidos, 
        id_estado, fecha_vigencia_desde, fecha_vigencia_hasta, 
        fecha_ultimo_acceso, requiere_cambio_pass, activo 
    } = req.body;

    try {
        // 1. Verificar si existe
        const usuario = await Usuario.findByPk(id);
        if (!usuario) {
            return res.status(404).json({ msg: `No existe un usuario con el ID ${id}` });
        }

        // 2. Validación de unicidad (que otro usuario no tenga el nuevo correo/cuenta)
        const duplicado = await Usuario.findOne({
            where: {
                [Op.or]: [{ cuenta }, { correo }],
                id: { [Op.ne]: id } // Excluimos al usuario que estamos editando
            }
        });
        if (duplicado) {
            return res.status(409).json({ msg: 'La cuenta o el correo ya están siendo utilizados por otro usuario.' });
        }

        // 3. Preparar datos (Si envían contraseña, la hasheamos)
        const datosAActualizar: any = {
            cuenta, correo, nombres, apellidos, id_estado,
            fecha_vigencia_desde, fecha_vigencia_hasta,
            fecha_ultimo_acceso, requiere_cambio_pass, activo
        };

        if (contrasena) {
            const salt = bcrypt.genSaltSync(10);
            datosAActualizar.contrasena_hash = bcrypt.hashSync(contrasena, salt);
        }

       
        Object.keys(datosAActualizar).forEach(key => 
            datosAActualizar[key] === undefined && delete datosAActualizar[key]
        );
        // --------------------------------------------------------


        // 4. Actualizar
        await usuario.update(datosAActualizar);

        // 5. Respuesta (excluimos el hash por seguridad)
        const usuarioJson = usuario.toJSON();
        delete usuarioJson.contrasena_hash;

        return res.status(200).json({
            msg: 'Usuario actualizado exitosamente',
            data: usuarioJson
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error interno al actualizar usuario' });
    }
};

export const deleteUsuario = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string, 10);

    try {
        const usuario = await Usuario.findByPk(id);
        if (!usuario) {
            return res.status(404).json({ msg: `No existe un usuario con el ID ${id}` });
        }

        // Realizamos el borrado lógico
        await usuario.update({
            activo: false,
            id_estado: 2 // Asumiendo que 0 es el estado para "inactivo/eliminado"
        });

        return res.status(200).json({
            msg: `Usuario ${id} desactivado correctamente`,
            data: usuario
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al intentar desactivar el usuario' });
    }
};

export const cambiarEstadoUsuario = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string, 10);
    const { id_estado } = req.body;

    try {
      
        const estadoValido = await CatEstadoUsuario.findByPk(id_estado);
        
        if (!estadoValido) {
            return res.status(400).json({ 
                msg: `El estado ID ${id_estado} no existe en el catálogo.` 
            });
        }

      
        //const usuario = await Usuario.findByPk(id);
        const usuario = (await Usuario.findByPk(id)) as any;
        if (!usuario) {
            return res.status(404).json({ msg: `Usuario con ID ${id} no encontrado` });
        }

      
        const nuevoActivo = (id_estado === 1);

        await usuario.update({
            id_estado,
            activo: nuevoActivo
        });

        return res.status(200).json({
            msg: `Usuario ${id} actualizado correctamente al estado: ${estadoValido.get('descripcion')}`,
            data: { id: usuario.id, id_estado, activo: nuevoActivo }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al cambiar el estado del usuario' });
    }
};

export const resetIntentosFallidos = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string, 10);

    try {
        const usuario = await Usuario.findByPk(id) as any;
        
        if (!usuario) {
            return res.status(404).json({ msg: `Usuario con ID ${id} no encontrado` });
        }

        // Reseteo directo a 0 en el servidor
        await usuario.update({
            intentos_fallidos: 0
        });

        return res.status(200).json({
            msg: `Intentos fallidos reseteados a 0 para el usuario ${id}`
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al resetear intentos fallidos' });
    }
};

