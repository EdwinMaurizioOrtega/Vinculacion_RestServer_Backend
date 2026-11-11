import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const RolRutaAcceso = db_Connection_MySql.define('RolRutaAcceso', {
    id: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true,
        field: 'id' // Nombre exacto en la BD
    },
    id_rol: { 
        type: DataTypes.INTEGER, 
        allowNull: false,
        field: 'id_rol', // 🛡️ Fuerza a Sequelize a usar id_rol en lugar de idRol o catRolId
        references: {
            model: 'cat_rol', 
            key: 'id'
        }
    },
    url_ruta: { 
        type: DataTypes.STRING(200), 
        allowNull: false,
        field: 'url_ruta'
    },
    nombre_vista: { 
        type: DataTypes.STRING(100), 
        allowNull: false,
        field: 'nombre_vista'
    },
    icono: { 
        type: DataTypes.STRING(60), 
        allowNull: true,
        field: 'icono'
    },
    orden: { 
        type: DataTypes.TINYINT, 
        allowNull: false, 
        defaultValue: 0,
        field: 'orden'
    },
    visible_menu: { 
        type: DataTypes.BOOLEAN, 
        allowNull: false, 
        defaultValue: true,
        field: 'visible_menu' // 🛡️ Asegura el mapeo con tinyint(1)
    },
    activo: { 
        type: DataTypes.BOOLEAN, 
        allowNull: false, 
        defaultValue: true,
        field: 'activo' // 🛡️ Asegura el mapeo con tinyint(1)
    }
}, {
    tableName: 'rol_ruta_acceso',
    freezeTableName: true, // 🛡️ Evita que Sequelize pluralice o altere el nombre de la tabla
    timestamps: false,
    indexes: [
        {
            unique: true,
            fields: ['id_rol', 'url_ruta'],
            name: 'uq_rol_ruta'
        }
    ]
});

export default RolRutaAcceso;