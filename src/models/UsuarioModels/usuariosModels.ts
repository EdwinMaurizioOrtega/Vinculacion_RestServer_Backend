import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';
import CatEstadoUsuario from './cat_estado_usuario_models.js';
 // Importa el catálogo

const Usuario = db_Connection_MySql.define('Usuario', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    cuenta: { type: DataTypes.STRING(60), allowNull: false, unique: true },
    correo: { type: DataTypes.STRING(120), allowNull: false, unique: true },
    contrasena_hash: { type: DataTypes.STRING(255), allowNull: false },
    
    // Aquí vinculamos la relación
    id_estado: { 
        type: DataTypes.INTEGER, 
        allowNull: false, 
        defaultValue: 1,
        references: {
            model: CatEstadoUsuario,
            key: 'id'
        }
    },
    
    fecha_vigencia_desde: { type: DataTypes.DATEONLY, allowNull: false },
    fecha_vigencia_hasta: { type: DataTypes.DATEONLY, allowNull: true },
    nombres: { type: DataTypes.STRING(100), allowNull: false },
    apellidos: { type: DataTypes.STRING(100), allowNull: false },
    intentos_fallidos: { type: DataTypes.TINYINT, defaultValue: 0 },
    fecha_ultimo_acceso: { type: DataTypes.DATE, allowNull: true },
    token_recuperacion: { type: DataTypes.STRING(255), allowNull: true },
    token_expira_en: { type: DataTypes.DATE, allowNull: true },
    requiere_cambio_pass: { type: DataTypes.BOOLEAN, defaultValue: false },
    creado_por: { type: DataTypes.INTEGER, allowNull: true },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    
    // Al usar timestamps: true, estos campos se gestionan automáticamente
    fecha_registro: { type: DataTypes.DATE },
    fecha_actualizacion: { type: DataTypes.DATE }
    
}, {
    tableName: 'usuario', 
    timestamps: true,   
    createdAt: 'fecha_registro',
    updatedAt: 'fecha_actualizacion'
});

// Definimos la relación aquí mismo para que Sequelize la conozca
Usuario.belongsTo(CatEstadoUsuario, { 
    foreignKey: 'id_estado', 
    as: 'estado' 
});

export default Usuario;