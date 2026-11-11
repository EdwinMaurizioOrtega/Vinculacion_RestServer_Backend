import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnRecursosActividades = db_Connection_MySql.define('MnRecursosActividades', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    recursos_financieros: { type: DataTypes.TEXT },
    recursos_fisicos: { type: DataTypes.TEXT },
    mobiliario: { type: DataTypes.TEXT },
    local: { type: DataTypes.TEXT },
    actividades: { type: DataTypes.TEXT },
    socios: { type: DataTypes.TEXT }
}, {
    tableName: 'mn_recursos_actividades',
    timestamps: false
});

export default MnRecursosActividades;
