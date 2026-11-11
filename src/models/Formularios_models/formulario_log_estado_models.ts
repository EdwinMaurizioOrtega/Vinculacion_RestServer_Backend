import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const FormularioLogEstado = db_Connection_MySql.define('formulario_log_estado', {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
    },
    id_formulario: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    id_emprendedor: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    id_estado_anterior: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    id_estado_nuevo: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    id_usuario: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    motivo: {
        type: DataTypes.STRING(300),
        allowNull: true,
    },
    fecha_cambio: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    ip_origen: {
        type: DataTypes.STRING(45),
        allowNull: true,
    }
}, {
    tableName: 'formulario_log_estado',
    timestamps: false,
});

export default FormularioLogEstado;