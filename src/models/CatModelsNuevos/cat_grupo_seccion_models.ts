import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatGrupoSeccion = db_Connection_MySql.define('CatGrupoSeccion', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    codigo: { type: DataTypes.STRING(20), allowNull: false },
    descripcion: { type: DataTypes.STRING(60), allowNull: false },
    orden: { type: DataTypes.TINYINT, allowNull: false },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, {
    tableName: 'cat_grupo_seccion',
    timestamps: false
});

export default CatGrupoSeccion;
