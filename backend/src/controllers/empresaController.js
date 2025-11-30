const { Empresa } = require('../models');

exports.getPerfil = async (req, res) => {
    try {
        // Assuming req.user.empresaId is set by auth middleware
        const empresaId = req.user.empresaId;
        const empresa = await Empresa.findByPk(empresaId);

        if (!empresa) {
            return res.status(404).json({ message: 'Empresa no encontrada' });
        }

        res.json(empresa);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener perfil' });
    }
};

exports.updatePerfil = async (req, res) => {
    try {
        const empresaId = req.user.empresaId;
        const {
            razonSocial, cuit, rubro, contacto, telefono, direccion, email,
            totalEmpleados, empleadosMasculino, empleadosFemenino,
            capacidadInstalada, consumoEnergia, consumoAgua, conexionRedAgua, pozoAgua,
            exporta, productosExportados, importa, productosImportados
        } = req.body;

        const empresa = await Empresa.findByPk(empresaId);
        if (!empresa) {
            return res.status(404).json({ message: 'Empresa no encontrada' });
        }

        // Update fields
        await empresa.update({
            razonSocial, cuit, rubro, contacto, telefono, direccion, email,
            totalEmpleados, empleadosMasculino, empleadosFemenino,
            capacidadInstalada, consumoEnergia, consumoAgua, conexionRedAgua, pozoAgua,
            exporta, productosExportados, importa, productosImportados,
            ultimoUsuarioEditor: req.user.id, // Assuming req.user.id exists
            fechaUltimaModificacion: new Date()
        });

        res.json({ message: 'Perfil actualizado correctamente', empresa });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar perfil' });
    }
};
