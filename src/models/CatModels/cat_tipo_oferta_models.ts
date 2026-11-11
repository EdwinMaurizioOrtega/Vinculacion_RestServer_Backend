import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatTipoOferta = db_Connection_MySql.define('CatTipoOferta', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    descripcion: { type: DataTypes.STRING(30), allowNull: false },
    activo: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 }
}, {
    tableName: 'cat_tipo_oferta',
    timestamps: false
});

export default CatTipoOferta;