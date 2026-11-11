import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatAreaAsistencia = db_Connection_MySql.define('CatAreaAsistencia', {

    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    descripcion: { type: DataTypes.STRING(60), allowNull: false },

    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
    
}, {
    tableName: 'cat_area_asistencia',
    timestamps: false
});

export default CatAreaAsistencia;