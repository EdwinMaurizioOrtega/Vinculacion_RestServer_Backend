import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const FormularioRefInfraestructura = db_Connection_MySql.define('FormularioRefInfraestructura', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_formulario_ref: { type: DataTypes.INTEGER, allowNull: false },
    id_infraestructura: { type: DataTypes.INTEGER, allowNull: true },
    descripcion_otro: { type: DataTypes.STRING(120), allowNull: true }
}, {
    tableName: 'formulario_ref_infraestructura',
    timestamps: false
});

export default FormularioRefInfraestructura;