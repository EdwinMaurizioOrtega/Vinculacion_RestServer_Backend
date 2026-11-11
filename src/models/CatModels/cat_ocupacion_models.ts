import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const CatOcupacion = db_Connection_MySql.define('CatOcupacion', {
    id: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    descripcion: { 
        type: DataTypes.STRING(60), 
        allowNull: false 
    },
    activo: { 
        type: DataTypes.TINYINT, // Ajustado a tinyint(1) tal cual lo indicaste
        allowNull: false,
        defaultValue: 1
    }
}, {
    tableName: 'cat_ocupacion',
    timestamps: false
});

export default CatOcupacion;