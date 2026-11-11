import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatEstadoModelo = db_Connection_MySql.define('CatEstadoModelo', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    codigo: { type: DataTypes.STRING(20), allowNull: false },
    descripcion: { type: DataTypes.STRING(80), allowNull: false },
    es_terminal: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    orden: { type: DataTypes.TINYINT, allowNull: false },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, {
    tableName: 'cat_estado_modelo',
    timestamps: false
});

export default CatEstadoModelo;
