import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const FormularioRefSector = db_Connection_MySql.define('FormularioRefSector', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_formulario_ref: { type: DataTypes.INTEGER, allowNull: false },
    id_sector: { type: DataTypes.INTEGER, allowNull: true },
    sector_otro: { type: DataTypes.STRING(80), allowNull: true }
}, {
    tableName: 'formulario_ref_sector',
    timestamps: false
});

export default FormularioRefSector;