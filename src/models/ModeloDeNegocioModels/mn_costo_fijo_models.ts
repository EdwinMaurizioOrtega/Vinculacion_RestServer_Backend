import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnCostoFijo = db_Connection_MySql.define('MnCostoFijo', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    detalle: { type: DataTypes.STRING(150), allowNull: false },
    valor: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0.00 }
}, {
    tableName: 'mn_costo_fijo',
    timestamps: false
});

export default MnCostoFijo;
