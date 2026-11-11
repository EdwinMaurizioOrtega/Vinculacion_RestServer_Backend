import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnCostoVariable = db_Connection_MySql.define('MnCostoVariable', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    id_categoria: { type: DataTypes.INTEGER, allowNull: false },
    descripcion: { type: DataTypes.STRING(150), allowNull: false },
    cantidad: { type: DataTypes.DECIMAL(10,3), allowNull: false, defaultValue: 0 },
    id_unidad: { type: DataTypes.INTEGER },
    costo_unitario: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0.00 }
}, {
    tableName: 'mn_costo_variable',
    timestamps: false
});

export default MnCostoVariable;
