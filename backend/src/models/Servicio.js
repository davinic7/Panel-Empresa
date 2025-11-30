module.exports = (sequelize, DataTypes) => {
    const Servicio = sequelize.define('Servicio', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false
        },
        descripcion: DataTypes.TEXT,
        activo: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        tableName: 'Servicios',
        timestamps: true
    });

    Servicio.associate = function (models) {
        Servicio.hasMany(models.SolicitudServicio, { foreignKey: 'servicioId' });
    };

    return Servicio;
};
