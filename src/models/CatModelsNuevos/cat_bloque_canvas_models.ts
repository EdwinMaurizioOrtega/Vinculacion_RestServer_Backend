import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';


const CatBloqueCanvas = db_Connection_MySql.define('CatBloqueCanvas', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    codigo: { type: DataTypes.STRING(5), allowNull: false },
    descripcion: { type: DataTypes.STRING(60), allowNull: false },
    orden: { type: DataTypes.TINYINT, allowNull: false },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, {
    tableName: 'cat_bloque_canvas',
    timestamps: false
});

export default CatBloqueCanvas;
