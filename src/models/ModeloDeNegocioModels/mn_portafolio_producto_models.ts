import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnPortafolioProducto = db_Connection_MySql.define('MnPortafolioProducto', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_fuente_ingreso: { type: DataTypes.INTEGER, allowNull: false },
    codigo_producto: { type: DataTypes.STRING(30) },
    orden: { type: DataTypes.TINYINT, allowNull: false, defaultValue: 1 },
    precio: { type: DataTypes.DECIMAL(10,2) },
    peso: { type: DataTypes.INTEGER }
}, {
    tableName: 'mn_portafolio_producto',
    timestamps: false
});

export default MnPortafolioProducto;
