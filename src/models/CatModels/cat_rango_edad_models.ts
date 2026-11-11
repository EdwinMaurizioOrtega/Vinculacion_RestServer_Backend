import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatRangoEdad = db_Connection_MySql.define('CatRangoEdad', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    codigo: { type: DataTypes.STRING(10), allowNull: false },
    descripcion: { type: DataTypes.STRING(80), allowNull: false },
    edad_min: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false },
    edad_max: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    tableName: 'cat_rango_edad', // Asegúrate que este sea el nombre real en tu BD
    timestamps: false
});

export default CatRangoEdad;