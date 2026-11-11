import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatSituacionEmprendedor = db_Connection_MySql.define('CatSituacionEmprendedor', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(120), allowNull: false },
    activo: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 }
}, {
    tableName: 'cat_situacion_emprendedor',
    timestamps: false
});

export default CatSituacionEmprendedor;