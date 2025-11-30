const { Servicio, SolicitudServicio } = require('../models');

exports.getServicios = async (req, res) => {
    try {
        const servicios = await Servicio.findAll({ where: { activo: true } });
        res.json(servicios);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener servicios' });
    }
};

exports.solicitarServicio = async (req, res) => {
    try {
        const empresaId = req.user.empresaId;
        const { servicioId, comentarios } = req.body;

        const solicitud = await SolicitudServicio.create({
            empresaId,
            servicioId,
            comentarios,
            estado: 'pendiente'
        });

        res.status(201).json({ message: 'Solicitud enviada correctamente', solicitud });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al solicitar servicio' });
    }
};

exports.getSolicitudes = async (req, res) => {
    try {
        const empresaId = req.user.empresaId;
        const solicitudes = await SolicitudServicio.findAll({
            where: { empresaId },
            include: [{ model: Servicio }]
        });
        res.json(solicitudes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener solicitudes' });
    }
};
