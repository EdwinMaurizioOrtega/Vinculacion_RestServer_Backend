import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatEstadoCivil = db_Connection_MySql.define('CatEstadoCivil', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(40), allowNull: false },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    tableName: 'cat_estado_civil',
    timestamps: false
});

export default CatEstadoCivil;