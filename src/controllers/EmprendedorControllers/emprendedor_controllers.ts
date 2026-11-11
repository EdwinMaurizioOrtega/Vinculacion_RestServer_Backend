import type { Request, Response } from 'express';
import { Op } from 'sequelize';
import Emprendedor from '../../models/EmprendedorModels/emprendedor_models.js';


export const getEmprendedorById = async (req: Request, res: Response) => {
    const  id  = parseInt(req.params.id as string);

    try {
        const emprendedor = await Emprendedor.findByPk(id);

        if (!emprendedor) {
            return res.status(404).json({
                ok: false,
                msg: `No existe un emprendedor con el ID: ${id}`
            });
        }

        res.json({
            ok: true,
            emprendedor
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({
            ok: false,
            msg: 'Error al consultar el emprendedor'
        });
    }
};

export const getEmprendedores = async (req: Request, res: Response) => {
    const { limit = '10', page = '1', search = '' } = req.query;
    const limitN = Number(limit);
    const offsetN = (Number(page) - 1) * limitN;

    try {
        // Construimos el filtro de búsqueda
        const whereClause = search ? {
            [Op.or]: [
                { nombres_apellidos: { [Op.like]: `%${search}%` } },
                { cedula: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } }
            ],
            activo: 1
        } : { activo: 1 };

        const { count, rows } = await Emprendedor.findAndCountAll({
            where: whereClause,
            limit: limitN,
            offset: offsetN
        });

        res.json({ ok: true, total: count, emprendedores: rows });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error en base de datos', error: e });
    }
};


export const crearEmprendedor = async (req: Request, res: Response) => {
    // 1. Extraemos solo lo permitido (esto blinda tu API)
    const {
        nombres_apellidos, cedula, email, celular, nacionalidad,
        fecha_nacimiento, edad, id_rango_edad, ciudad, parroquia,
        barrio_comunidad, calle_numero, calle_secundaria, id_estado_civil,
        tiene_discapacidad, id_tipo_discapacidad, porcentaje_discapacidad,
        numero_carnet_discapacidad, cantidad_cargas_familiares, 
        cargas_con_discapacidad, id_genero, id_etnia, etnia_otra,
        id_nivel_estudios, titulo_profesional, id_ocupacion, 
        ocupacion_otra, id_nivel_ingresos
    } = req.body;

    if (!cedula || !email || !nombres_apellidos || !id_rango_edad) {
        return res.status(400).json({ 
            ok: false, 
            msg: 'Campos obligatorios faltantes (cédula, email, nombres o rango de edad).' 
        });
    }

    try {
        // 2. Verificar existencia previa
  /*       const existe = await Emprendedor.findOne({ where: { cedula } });
        if (existe) {
            return res.status(409).json({ ok: false, msg: 'Ya existe un emprendedor con esa cédula' });
        }

        // Verificamos si el Email ya existe
        const existeEmail = await Emprendedor.findOne({ where: { email } });
        if (existeEmail) {
            return res.status(409).json({ ok: false, msg: 'El correo electrónico ya se encuentra registrado.' });
        }
 */

        const existe = await Emprendedor.findOne({ 
    where: { [Op.or]: [{ cedula }, { email }] } 
});

        // 1. Primero validamos si existe
        if (existe) {
            // 2. Usamos "as any" o definimos el tipo para evitar el error de TS
            const emprendedor = existe as any; 

            const msg = (emprendedor.cedula === cedula) 
                ? 'Ya existe un emprendedor con esa cédula' 
                : 'El correo electrónico ya se encuentra registrado en otro usuario';
                
            return res.status(409).json({ ok: false, msg });
        }

        // 3. Crear usando un objeto estructurado (nada de req.body directo)
        const nuevoEmprendedor = await Emprendedor.create({
            nombres_apellidos,
            cedula,
            email,
            celular,
            nacionalidad: nacionalidad || 'Ecuatoriana', // Valor por defecto seguro
            fecha_nacimiento,
            edad,
            id_rango_edad,
            ciudad,
            parroquia,
            barrio_comunidad,
            calle_numero,
            calle_secundaria,
            id_estado_civil,
            tiene_discapacidad: !!tiene_discapacidad, // Forzar booleano
            id_tipo_discapacidad,
            porcentaje_discapacidad,
            numero_carnet_discapacidad,
            cantidad_cargas_familiares,
            cargas_con_discapacidad,
            id_genero,
            id_etnia,
            etnia_otra,
            id_nivel_estudios,
            titulo_profesional,
            id_ocupacion,
            ocupacion_otra,
            id_nivel_ingresos
            // 'activo' y 'fecha_registro' se manejan por defecto en DB, no tocamos aquí
        });

        res.status(201).json({ ok: true, emprendedor: nuevoEmprendedor });

    } catch (e: any) {
        console.error("Error al crear emprendedor:", e);
        res.status(500).json({ ok: false, msg: 'Error interno del servidor', error: e.message });
    }
};

export const actualizarEmprendedor = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ ok: false, msg: 'ID inválido' });

    // 1. Extraemos SOLO los campos permitidos mediante desestructuración
    const {
        nombres_apellidos, cedula, email, celular, nacionalidad,
        fecha_nacimiento, edad, id_rango_edad, ciudad, parroquia,
        barrio_comunidad, calle_numero, calle_secundaria, id_estado_civil,
        tiene_discapacidad, id_tipo_discapacidad, porcentaje_discapacidad,
        numero_carnet_discapacidad, cantidad_cargas_familiares, 
        cargas_con_discapacidad, id_genero, id_etnia, etnia_otra,
        id_nivel_estudios, titulo_profesional, id_ocupacion, 
        ocupacion_otra, id_nivel_ingresos,activo
    } = req.body;

    try {
        const emprendedor = await Emprendedor.findByPk(id);
        if (!emprendedor) {
            return res.status(404).json({ ok: false, msg: 'Emprendedor no encontrado' });
        }

        // 2. Validación de duplicados (solo si se intenta cambiar la cédula o el email)
        if (cedula || email) {
            const whereClause: any = { id: { [Op.ne]: id } };
            const orConditions = [];
            if (cedula) orConditions.push({ cedula });
            if (email) orConditions.push({ email });
            whereClause[Op.or] = orConditions;

            const duplicado = await Emprendedor.findOne({ where: whereClause });
            if (duplicado) {
                return res.status(409).json({ ok: false, msg: 'Cédula o Email ya registrados en otro usuario.' });
            }
        }

        if(activo == 0){
            return res.status(400).json({ ok: false, msg: 'No se permite eliminar un usuario solo activarlo.' });
        }
        // 3. Crear un objeto limpio: solo incluimos lo que NO sea undefined
        const camposAActualizar: any = {};
        
        // Esta lista asegura que solo estos campos se procesen
        const camposPermitidos = {
            nombres_apellidos, cedula, email, celular, nacionalidad,
            fecha_nacimiento, edad, id_rango_edad, ciudad, parroquia,
            barrio_comunidad, calle_numero, calle_secundaria, id_estado_civil,
            tiene_discapacidad, id_tipo_discapacidad, porcentaje_discapacidad,
            numero_carnet_discapacidad, cantidad_cargas_familiares, 
            cargas_con_discapacidad, id_genero, id_etnia, etnia_otra,
            id_nivel_estudios, titulo_profesional, id_ocupacion, 
            ocupacion_otra, id_nivel_ingresos, activo
        };

        // Solo copiamos las propiedades que existen (que no son undefined)
        for (const [key, value] of Object.entries(camposPermitidos)) {
            if (value !== undefined) {
                camposAActualizar[key] = value;
            }
        }

        // 4. Actualización segura
        await emprendedor.update(camposAActualizar);

        res.json({ ok: true, msg: 'Emprendedor actualizado exitosamente' });

    } catch (e: any) {
        console.error("Error en PUT:", e);
        res.status(500).json({ ok: false, msg: 'Error al actualizar', error: e.message });
    }
};

/* export const actualizarEmprendedor = async (req: Request, res: Response) => {
    const  id  = Number(req.params.id);
    

       if (isNaN(id)) {
        return res.status(400).json({ ok: false, msg: 'ID inválido' });
    }

    // 1. Extraemos solo los campos permitidos
    const {
        nombres_apellidos,
        cedula, 
        email, 
        celular, 
        nacionalidad,
        fecha_nacimiento, 
        edad, 
        id_rango_edad, 
        ciudad, 
        parroquia,
        barrio_comunidad, 
        calle_numero, 
        calle_secundaria, 
        id_estado_civil,
        tiene_discapacidad, 
        id_tipo_discapacidad, 
        porcentaje_discapacidad,
        numero_carnet_discapacidad, 
        cantidad_cargas_familiares, 
        cargas_con_discapacidad, 
        id_genero, 
        id_etnia, 
        etnia_otra,
        id_nivel_estudios, 
        titulo_profesional, 
        id_ocupacion, 
        ocupacion_otra, 
        id_nivel_ingresos

    } = req.body;

    try {
        // 2. Buscar si el emprendedor existe
        const emprendedor = await Emprendedor.findByPk(id);
        if (!emprendedor) {
            return res.status(404).json({ ok: false, msg: 'Emprendedor no encontrado' });
        }

        // 3. Protección de duplicados (evitar que la cedula/email pertenezcan a OTRO usuario)
        // Buscamos si existe OTRO registro con la misma cedula o email
        const duplicado = await Emprendedor.findOne({
            where: {
                [Op.or]: [{ cedula }, { email }],
                id: { [Op.ne]: id } // Que NO sea el mismo ID que estamos editando
            }
        });

        if (duplicado) {
            return res.status(409).json({ 
                ok: false, 
                msg: 'La cédula o el email ya están siendo utilizados por otro emprendedor.' 
            });
        }

        // 4. Actualización explícita
        await emprendedor.update({
            nombres_apellidos, cedula, email, celular, nacionalidad,
            fecha_nacimiento, edad, id_rango_edad, ciudad, parroquia,
            barrio_comunidad, calle_numero, calle_secundaria, id_estado_civil,
            tiene_discapacidad, id_tipo_discapacidad, porcentaje_discapacidad,
            numero_carnet_discapacidad, cantidad_cargas_familiares, 
            cargas_con_discapacidad, id_genero, id_etnia, etnia_otra,
            id_nivel_estudios, titulo_profesional, id_ocupacion, 
            ocupacion_otra, id_nivel_ingresos
        });

        res.json({ ok: true, msg: 'Emprendedor actualizado correctamente' });

    } catch (e: any) {
        console.error("Error en PUT:", e);
        res.status(500).json({ ok: false, msg: 'Error interno del servidor', error: e.message });
    }
};

 */
// Controlador sugerido (DELETE)
export const eliminarEmprendedor = async (req: Request, res: Response) => {
    const  id  = Number(req.params.id);
    // Validar que el número sea válido
    if (isNaN(id)) {
        return res.status(400).json({ ok: false, msg: 'ID inválido' });
    }

    console.log(`Id a eliminar:  ${id}`)

    try {

        const emprendedor = await Emprendedor.findByPk(id);
        if (!emprendedor) return res.status(404).json({ msg: 'No encontrado' });

        // Eliminación lógica
        await emprendedor.update({ activo: 0 });
        
        res.json({ ok: true, msg: `Emprendedor con id ${id} desactivado exitosamente ` });
    } catch (e) {
        res.status(500).json({ ok: false, msg: 'Error al desactivar', error: e });
    }
};