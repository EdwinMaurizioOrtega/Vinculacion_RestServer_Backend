import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const PerfilUsuario = db_Connection_MySql.define('perfil_usuario', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    id_usuario: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true // Relación 1:1 estricta con la tabla usuario
    },
    dependencia: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    cargo: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    telefono_ext: {
        type: DataTypes.STRING(10),
        allowNull: true,
    },
    avatar_url: {
        type: DataTypes.STRING(300),
        allowNull: true,
    },
    idioma: {
        type: DataTypes.STRING(5),
        defaultValue: 'es-EC',
    },
    zona_horaria: {
        type: DataTypes.STRING(50),
        defaultValue: 'America/Guayaquil',
    },
    celular_contacto: {
        type: DataTypes.STRING(15),
        allowNull: true,
    },
    fecha_actualizacion: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    }
}, {
    tableName: 'perfil_usuario',
    timestamps: false,
});

export default PerfilUsuario;