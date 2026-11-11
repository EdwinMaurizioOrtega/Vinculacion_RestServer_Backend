import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnFoda = db_Connection_MySql.define('MnFoda', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    id_cuadrante: { type: DataTypes.INTEGER, allowNull: false },
    contenido: { type: DataTypes.TEXT }
}, {
    tableName: 'mn_foda',
    timestamps: false
});

export default MnFoda;
