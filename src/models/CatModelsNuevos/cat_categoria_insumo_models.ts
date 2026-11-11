import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';


const CatCategoriaInsumo = db_Connection_MySql.define('CatCategoriaInsumo', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(40), allowNull: false },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, {
    tableName: 'cat_categoria_insumo',
    timestamps: false
});

export default CatCategoriaInsumo;
