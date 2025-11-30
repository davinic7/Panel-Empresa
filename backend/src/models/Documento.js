module.exports = (sequelize, DataTypes) => {
    const Documento = sequelize.define('Documento', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        tipo: DataTypes.STRING, // Certificado, Licencia, etc.
        nombreArchivo: DataTypes.STRING,
        rutaArchivo: DataTypes.STRING,
        fechaSubida: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        empresaId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'Documentos',
        timestamps: true
    });

    Documento.associate = function (models) {
        Documento.belongsTo(models.Empresa, { foreignKey: 'empresaId' });
    };

    return Documento;
};
