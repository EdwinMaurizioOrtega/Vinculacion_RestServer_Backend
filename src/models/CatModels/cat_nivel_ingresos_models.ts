import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatNivelIngresos = db_Connection_MySql.define('CatNivelIngresos', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(60), allowNull: false },
    orden: { type: DataTypes.TINYINT, allowNull: false },
    activo: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 }
}, {
    tableName: 'cat_nivel_ingresos',
    timestamps: false
});

export default CatNivelIngresos;