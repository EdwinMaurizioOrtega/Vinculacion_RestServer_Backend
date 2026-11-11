import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const FormularioAsistRequerimiento = db_Connection_MySql.define('FormularioAsistRequerimiento', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_formulario_asist: { type: DataTypes.INTEGER, allowNull: false },
    id_tema: { type: DataTypes.INTEGER, allowNull: false },
    requerimiento: { type: DataTypes.TEXT }
}, {
    tableName: 'formulario_asist_requerimiento',
    timestamps: false
});

export default FormularioAsistRequerimiento;