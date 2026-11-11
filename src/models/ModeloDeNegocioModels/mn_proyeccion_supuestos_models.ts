import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnProyeccionSupuestos = db_Connection_MySql.define('MnProyeccionSupuestos', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    precio: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 1.00 },
    costos_fijos: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0.00 },
    crecimiento: { type: DataTypes.DECIMAL(5,2), allowNull: false, defaultValue: 0.00 },
    start_units: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    var_ratio: { type: DataTypes.DECIMAL(5,2), allowNull: false, defaultValue: 0.00 },
    margen: { type: DataTypes.DECIMAL(5,2), allowNull: false, defaultValue: 0.00 },
    aumento_anual_cfijos: { type: DataTypes.DECIMAL(18,4), allowNull: false, defaultValue: 0.0000 }
}, {
    tableName: 'mn_proyeccion_supuestos',
    timestamps: false
});

export default MnProyeccionSupuestos;