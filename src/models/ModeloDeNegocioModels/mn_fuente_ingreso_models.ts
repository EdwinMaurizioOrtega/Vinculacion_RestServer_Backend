import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnFuenteIngreso = db_Connection_MySql.define('MnFuenteIngreso', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    fuente_ingreso: { type: DataTypes.TEXT, allowNull: false }
}, {
    tableName: 'mn_fuente_ingreso',
    timestamps: false
});

export default MnFuenteIngreso;
