import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatGenero = db_Connection_MySql.define('CatGenero', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(30), allowNull: false },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    tableName: 'cat_genero',
    timestamps: false
});

export default CatGenero;