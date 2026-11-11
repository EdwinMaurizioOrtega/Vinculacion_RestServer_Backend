import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatEstadoEmprendedor = db_Connection_MySql.define('CatEstadoEmprendedor', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    codigo: { type: DataTypes.STRING(20), allowNull: false },
    descripcion: { type: DataTypes.STRING(80), allowNull: false },
    es_terminal: { type: DataTypes.BOOLEAN, defaultValue: false },
    orden: { type: DataTypes.TINYINT, allowNull: false },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    tableName: 'cat_estado_emprendedor',
    timestamps: false
});

export default CatEstadoEmprendedor;