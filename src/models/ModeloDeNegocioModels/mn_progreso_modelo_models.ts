import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const MnProgresoModelo = db_Connection_MySql.define('MnProgresoModelo', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_modelo: { type: DataTypes.INTEGER, allowNull: false },
    paso_numero: { type: DataTypes.TINYINT, allowNull: false },
    paso_descripcion: { type: DataTypes.STRING(100), allowNull: false },
    estado: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    fecha_guardado: { type: DataTypes.DATE },
    id_usuario_guardado: { type: DataTypes.INTEGER },
    fecha_registro: { type: DataTypes.DATE, allowNull: false },
    fecha_actualizacion: { type: DataTypes.DATE, allowNull: false }
}, {
    tableName: 'mn_progreso_modelo',
    timestamps: false
});

export default MnProgresoModelo;
