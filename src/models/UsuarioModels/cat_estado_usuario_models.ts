// src/models/UsuarioModels/cat_estado_usuario_models.ts
import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatEstadoUsuario = db_Connection_MySql.define('CatEstadoUsuario', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    codigo: { type: DataTypes.STRING(20), allowNull: false },
    descripcion: { type: DataTypes.STRING(80), allowNull: false },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    tableName: 'cat_estado_usuario',
    timestamps: false
});

export default CatEstadoUsuario;