import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnClientesCanales = db_Connection_MySql.define('MnClientesCanales', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    segmentos: { type: DataTypes.TEXT },
    canales: { type: DataTypes.TEXT },
    relacion: { type: DataTypes.TEXT },
    ingresos_texto: { type: DataTypes.TEXT }
}, {
    tableName: 'mn_clientes_canales',
    timestamps: false
});

export default MnClientesCanales;
