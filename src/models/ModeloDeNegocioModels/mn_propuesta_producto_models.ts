import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnPropuestaProducto = db_Connection_MySql.define('MnPropuestaProducto', {
    codigo_producto: { type: DataTypes.STRING(30), allowNull: false, primaryKey: true },
    id_propuesta: { type: DataTypes.INTEGER, allowNull: false },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    imagen: { type: DataTypes.TEXT }
}, {
    tableName: 'mn_propuesta_producto',
    timestamps: false
});

export default MnPropuestaProducto;
