import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatTemaAsistencia = db_Connection_MySql.define('CatTemaAsistencia', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_area: { type: DataTypes.INTEGER, allowNull: false },
    descripcion: { type: DataTypes.STRING(100), allowNull: false },
    activo: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 }
}, {
    tableName: 'cat_tema_asistencia',
    timestamps: false
});

export default CatTemaAsistencia;