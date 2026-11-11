import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const ModeloLogEstado = db_Connection_MySql.define('ModeloLogEstado', {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    id_estado_anterior: { type: DataTypes.INTEGER, allowNull: false },
    id_estado_nuevo: { type: DataTypes.INTEGER, allowNull: false },
    id_usuario: { type: DataTypes.INTEGER },
    motivo: { type: DataTypes.STRING(300) },
    fecha_cambio: { type: DataTypes.DATE, allowNull: false },
    ip_origen: { type: DataTypes.STRING(45) }
}, {
    tableName: 'modelo_log_estado',
    timestamps: false
});

export default ModeloLogEstado;
