import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatCuadranteFoda = db_Connection_MySql.define('CatCuadranteFoda', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    codigo: { type: DataTypes.CHAR(1), allowNull: false },
    descripcion: { type: DataTypes.STRING(30), allowNull: false },
    orden: { type: DataTypes.TINYINT, allowNull: false },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, {
    tableName: 'cat_cuadrante_foda',
    timestamps: false
});

export default CatCuadranteFoda;
