import { DataTypes } from 'sequelize';
// Subimos dos niveles para llegar a la carpeta Database
import { db_Connection_MySql } from '../../Database/configDB.js';

const UsuarioRol = db_Connection_MySql.define('usuario_rol', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    id_usuario: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    id_rol: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    fecha_asignacion: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    fecha_expiracion: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
    asignado_por: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    activo: {
        type: DataTypes.TINYINT,
        defaultValue: 1,
    },
    observacion: {
        type: DataTypes.STRING(200),
        allowNull: true,
    }
}, {
    tableName: 'usuario_rol',
    timestamps: false,
});

export default UsuarioRol;