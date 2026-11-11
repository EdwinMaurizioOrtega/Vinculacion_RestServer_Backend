import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const AuditoriaAcceso = db_Connection_MySql.define('AuditoriaAcceso', {
    id: { 
        type: DataTypes.BIGINT, 
        primaryKey: true, 
        autoIncrement: true 
    },
    id_usuario: { 
        type: DataTypes.INTEGER, 
        allowNull: true,
        references: {
            model: 'usuario', // Nombre de la tabla a la que hace referencia
            key: 'id'
        }
    },
    cuenta_intento: { 
        type: DataTypes.STRING(60), 
        allowNull: true 
    },
    evento: { 
        type: DataTypes.STRING(30), 
        allowNull: false 
        // Valores: LOGIN_OK, LOGIN_FAIL, LOGOUT, PASS_CHANGE, BLOQUEADO, PASS_RESET
    },
    ip_origen: { 
        type: DataTypes.STRING(45), 
        allowNull: true 
    },
    user_agent: { 
        type: DataTypes.STRING(300), 
        allowNull: true 
    },
    detalle: { 
        type: DataTypes.STRING(300), 
        allowNull: true 
    },
    fecha_evento: { 
        type: DataTypes.DATE, 
        allowNull: false, 
        defaultValue: DataTypes.NOW // Sequelize inyectará la fecha actual si no se manda en el body
    }
}, {
    tableName: 'auditoria_acceso',
    timestamps: false // Al ser false, ignora por completo 'createdAt' y 'updatedAt'
});

export default AuditoriaAcceso;