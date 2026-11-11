import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const ModeloNegocio = db_Connection_MySql.define('ModeloNegocio', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    n_tramite: { type: DataTypes.STRING(25), allowNull: false, unique: true },
    fecha_ingreso: { type: DataTypes.DATEONLY, allowNull: false },
    nombre_emprendimiento: { type: DataTypes.STRING(150), allowNull: false },
    id_sector: { type: DataTypes.INTEGER, allowNull: false },
    producto_linea: { type: DataTypes.STRING(100) },
    analista: { type: DataTypes.STRING(150), allowNull: false },
    observaciones: { type: DataTypes.TEXT },
    id_estado: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    fecha_registro: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    fecha_actualizacion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    id_usuario_registro: { type: DataTypes.INTEGER },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    tableName: 'modelo_negocio',
    timestamps: false
});

export default ModeloNegocio;
