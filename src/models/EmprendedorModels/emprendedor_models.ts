import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const Emprendedor = db_Connection_MySql.define('Emprendedor', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombres_apellidos: { type: DataTypes.STRING(150), allowNull: false },
    cedula: { type: DataTypes.CHAR(10), allowNull: false, unique: true },
    email: { type: DataTypes.STRING(120), allowNull: false },
    celular: { type: DataTypes.STRING(15), allowNull: false },
    nacionalidad: { type: DataTypes.STRING(40), defaultValue: 'Ecuatoriana' },
    fecha_nacimiento: { type: DataTypes.DATEONLY },
    edad: { type: DataTypes.TINYINT.UNSIGNED },
    id_rango_edad: { type: DataTypes.INTEGER, allowNull: false },
    ciudad: { type: DataTypes.STRING(60), allowNull: false },
    parroquia: { type: DataTypes.STRING(60), allowNull: false },
    barrio_comunidad: { type: DataTypes.STRING(80) },
    calle_numero: { type: DataTypes.STRING(100) },
    calle_secundaria: { type: DataTypes.STRING(100) },
    id_estado_civil: { type: DataTypes.INTEGER, allowNull: false },
    tiene_discapacidad: { type: DataTypes.BOOLEAN, defaultValue: false },
    id_tipo_discapacidad: { type: DataTypes.INTEGER },
    porcentaje_discapacidad: { type: DataTypes.DECIMAL(5, 2) }, // Agregado
    numero_carnet_discapacidad: { type: DataTypes.STRING(20) }, // Agregado
    cantidad_cargas_familiares: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false, defaultValue: 0 }, // Agregado
    cargas_con_discapacidad: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false, defaultValue: 0 }, // Agregado
    id_genero: { type: DataTypes.INTEGER, allowNull: false },
    id_etnia: { type: DataTypes.INTEGER, allowNull: false },
    etnia_otra: { type: DataTypes.STRING(40) },
    id_nivel_estudios: { type: DataTypes.INTEGER, allowNull: false },
    titulo_profesional: { type: DataTypes.STRING(120) },
    id_ocupacion: { type: DataTypes.INTEGER, allowNull: false },
    ocupacion_otra: { type: DataTypes.STRING(80) },
    id_nivel_ingresos: { type: DataTypes.INTEGER, allowNull: false },
    fecha_registro: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    tableName: 'emprendedor',
    timestamps: false
});

export default Emprendedor;