import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnContexto = db_Connection_MySql.define('MnContexto', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    antecedentes: { type: DataTypes.TEXT },
    justificacion: { type: DataTypes.TEXT },
    impacto: { type: DataTypes.TEXT },
    objetivo_general: { type: DataTypes.TEXT }
}, {
    tableName: 'mn_contexto',
    timestamps: false
});

export default MnContexto;
