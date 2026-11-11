import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnPropuestaValor = db_Connection_MySql.define('MnPropuestaValor', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    propuesta_valor: { type: DataTypes.TEXT }
}, {
    tableName: 'mn_propuesta_valor',
    timestamps: false
});

export default MnPropuestaValor;
