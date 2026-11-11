import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnInversionInicial = db_Connection_MySql.define('MnInversionInicial', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    id_categoria: { type: DataTypes.INTEGER, allowNull: false },
    descripcion: { type: DataTypes.STRING(150), allowNull: false },
    costo: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0.00 }
}, {
    tableName: 'mn_inversion_inicial',
    timestamps: false
});

export default MnInversionInicial;
