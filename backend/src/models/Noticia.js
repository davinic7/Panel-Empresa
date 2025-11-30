module.exports = (sequelize, DataTypes) => {
    const Noticia = sequelize.define('Noticia', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        titulo: {
            type: DataTypes.STRING,
            allowNull: false
        },
        descripcion: DataTypes.TEXT,
        fecha: DataTypes.DATEONLY,
        estado: {
            type: DataTypes.ENUM('pendiente', 'publicada', 'archivada', 'rechazada'),
            defaultValue: 'pendiente'
        },
        empresaId: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: 'Noticias',
        timestamps: true
    });

    Noticia.associate = function (models) {
        Noticia.belongsTo(models.Empresa, { foreignKey: 'empresaId' });
    };

    return Noticia;
};
