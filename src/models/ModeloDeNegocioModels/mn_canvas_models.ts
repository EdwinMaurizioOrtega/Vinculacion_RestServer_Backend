import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnCanvas = db_Connection_MySql.define('MnCanvas', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    id_bloque: { type: DataTypes.INTEGER, allowNull: false },
    contenido: { type: DataTypes.TEXT }
}, {
    tableName: 'mn_canvas',
    timestamps: false
});

export default MnCanvas;
