import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnIntroduccion = db_Connection_MySql.define('MnIntroduccion', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    introduccion: { type: DataTypes.TEXT },
    importancia: { type: DataTypes.TEXT }
}, {
    tableName: 'mn_introduccion',
    timestamps: false
});

export default MnIntroduccion;
