import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatNivelEstudios = db_Connection_MySql.define('CatNivelEstudios', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(60), allowNull: false },
    orden: { type: DataTypes.TINYINT, allowNull: false },
    activo: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 }
}, {
    tableName: 'cat_nivel_estudios',
    timestamps: false
});

export default CatNivelEstudios;