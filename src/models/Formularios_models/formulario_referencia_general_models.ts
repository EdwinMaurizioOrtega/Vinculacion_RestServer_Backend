import { DataTypes } from 'sequelize';
import { db_Connection_MySql } from '../../Database/configDB.js';

const FormularioReferenciaGeneral = db_Connection_MySql.define('FormularioReferenciaGeneral', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_emprendedor: { type: DataTypes.INTEGER, allowNull: false },
    fecha_formulario: { type: DataTypes.DATEONLY, allowNull: false },
    id_estado_emprendedor: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    // Sección: ¿Tiene emprendimiento?
    tiene_emprendimiento: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    esta_en_asociatividad: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    // Expectativas
    intencion_emprender: { type: DataTypes.BOOLEAN, allowNull: true },
    motivo_intencion_emprender: { type: DataTypes.TEXT, allowNull: true },
    intencion_mejorar: { type: DataTypes.BOOLEAN, allowNull: true },
    motivo_intencion_mejorar: { type: DataTypes.TEXT, allowNull: true },
    // Datos del emprendimiento
    nombre_emprendimiento: { type: DataTypes.STRING(150), allowNull: true },
    id_tipo_oferta: { type: DataTypes.INTEGER, allowNull: true },
    // Pago
    valor_pago_inicial: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
    codigo_pago: { type: DataTypes.STRING(25), allowNull: true },
    notas_adicionales: { type: DataTypes.TEXT, allowNull: true },
    // Firmas
    firma_solicitante: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    firma_delegado: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    // Control
    fecha_registro: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    usuario_registro: { type: DataTypes.STRING(60), allowNull: true }
}, {
    tableName: 'formulario_referencia_general',
    timestamps: false
});

export default FormularioReferenciaGeneral;
