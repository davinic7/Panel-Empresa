module.exports = (sequelize, DataTypes) => {
    const SolicitudServicio = sequelize.define('SolicitudServicio', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        empresaId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        servicioId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        estado: {
            type: DataTypes.ENUM('pendiente', 'aprobado', 'rechazado'),
            defaultValue: 'pendiente'
        },
        fechaSolicitud: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        comentarios: DataTypes.TEXT
    }, {
        tableName: 'SolicitudServicios',
        timestamps: true
    });

    SolicitudServicio.associate = function (models) {
        SolicitudServicio.belongsTo(models.Empresa, { foreignKey: 'empresaId' });
        SolicitudServicio.belongsTo(models.Servicio, { foreignKey: 'servicioId' });
    };

    return SolicitudServicio;
};
