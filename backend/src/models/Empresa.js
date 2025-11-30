module.exports = (sequelize, DataTypes) => {
    const Empresa = sequelize.define('Empresa', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        razonSocial: {
            type: DataTypes.STRING,
            allowNull: false
        },
        cuit: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        rubro: DataTypes.STRING,
        contacto: DataTypes.STRING,
        telefono: DataTypes.STRING,
        direccion: DataTypes.STRING,
        email: DataTypes.STRING,

        // Dotación
        totalEmpleados: DataTypes.INTEGER,
        empleadosMasculino: DataTypes.INTEGER,
        empleadosFemenino: DataTypes.INTEGER,

        // Infraestructura
        capacidadInstalada: DataTypes.STRING, // Descripción o unidad
        consumoEnergia: DataTypes.FLOAT,
        consumoAgua: DataTypes.FLOAT,
        conexionRedAgua: DataTypes.BOOLEAN,
        pozoAgua: DataTypes.BOOLEAN,

        // Comercio Exterior
        exporta: DataTypes.BOOLEAN,
        productosExportados: DataTypes.TEXT,
        importa: DataTypes.BOOLEAN,
        productosImportados: DataTypes.TEXT,

        // Ubicación (PostGIS)
        ubicacion: {
            type: DataTypes.GEOMETRY('POINT'),
            allowNull: true
        },

        // Auditoría
        ultimoUsuarioEditor: DataTypes.STRING, // ID o nombre del usuario que editó
        fechaUltimaModificacion: DataTypes.DATE
    }, {
        tableName: 'Empresas',
        timestamps: true
    });

    Empresa.associate = function (models) {
        Empresa.hasMany(models.Noticia, { foreignKey: 'empresaId' });
        Empresa.hasMany(models.Documento, { foreignKey: 'empresaId' });
        // Empresa.hasMany(models.ServicioSolicitud, { foreignKey: 'empresaId' });
    };

    return Empresa;
};
