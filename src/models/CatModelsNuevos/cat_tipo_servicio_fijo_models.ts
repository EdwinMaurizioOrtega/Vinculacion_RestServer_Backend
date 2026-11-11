import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatTipoServicioFijo = db_Connection_MySql.define('CatTipoServicioFijo', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(60), allowNull: false },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, {
    tableName: 'cat_tipo_servicio_fijo',
    timestamps: false
});

export default CatTipoServicioFijo;
