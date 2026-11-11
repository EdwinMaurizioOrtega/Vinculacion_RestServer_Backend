import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatSectorEmprendimiento = db_Connection_MySql.define('CatSectorEmprendimiento', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(60), allowNull: false },
    activo: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 }
}, {
    tableName: 'cat_sector_emprendimiento',
    timestamps: false
});

export default CatSectorEmprendimiento;