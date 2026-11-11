import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const FormularioAsistenciaTecnica = db_Connection_MySql.define('formulario_asistencia_tecnica', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    id_emprendedor: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    fecha_formulario: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    nombre_emprendimiento: {
        type: DataTypes.STRING(150),
        allowNull: true,
    },
    id_situacion: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    tasa_cancelada: {
        type: DataTypes.TINYINT,
        defaultValue: 0,
    },
    firma_solicitante: {
        type: DataTypes.TINYINT,
        defaultValue: 0,
    },
    notas: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    fecha_registro: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    usuario_registro: {
        type: DataTypes.STRING(60),
        allowNull: true,
    }
}, {
    tableName: 'formulario_asistencia_tecnica',
    timestamps: false,
});

export default FormularioAsistenciaTecnica;