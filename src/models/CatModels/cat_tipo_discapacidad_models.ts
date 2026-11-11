import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatTipoDiscapacidad = db_Connection_MySql.define('CatTipoDiscapacidad', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(80), allowNull: false },
    activo: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 }
}, {
    tableName: 'cat_tipo_discapacidad',
    timestamps: false
});

export default CatTipoDiscapacidad;