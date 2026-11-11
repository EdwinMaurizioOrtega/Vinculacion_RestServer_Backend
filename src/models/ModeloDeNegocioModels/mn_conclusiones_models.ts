import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnConclusiones = db_Connection_MySql.define('MnConclusiones', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    conclusiones: { type: DataTypes.TEXT }
}, {
    tableName: 'mn_conclusiones',
    timestamps: false
});

export default MnConclusiones;
