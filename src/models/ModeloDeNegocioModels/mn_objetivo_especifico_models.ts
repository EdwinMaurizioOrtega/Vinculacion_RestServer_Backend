import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnObjetivoEspecifico = db_Connection_MySql.define('MnObjetivoEspecifico', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    orden: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 },
    descripcion: { type: DataTypes.TEXT, allowNull: false }
}, {
    tableName: 'mn_objetivo_especifico',
    timestamps: false
});

export default MnObjetivoEspecifico;
