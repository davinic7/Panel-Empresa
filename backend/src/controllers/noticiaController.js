const { Noticia, Empresa } = require('../models');

exports.getNoticias = async (req, res) => {
    try {
        const empresaId = req.user.empresaId;
        const noticias = await Noticia.findAll({ where: { empresaId } });
        res.json(noticias);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener noticias' });
    }
};

exports.createNoticia = async (req, res) => {
    try {
        const empresaId = req.user.empresaId;
        const { titulo, descripcion, fecha } = req.body;

        const noticia = await Noticia.create({
            titulo,
            descripcion,
            fecha,
            estado: 'pendiente',
            empresaId
        });

        res.status(201).json({ message: 'Noticia creada correctamente', noticia });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear noticia' });
    }
};

exports.updateNoticia = async (req, res) => {
    try {
        const { id } = req.params;
        const empresaId = req.user.empresaId;
        const { titulo, descripcion, fecha } = req.body;

        const noticia = await Noticia.findOne({ where: { id, empresaId } });
        if (!noticia) {
            return res.status(404).json({ message: 'Noticia no encontrada' });
        }

        await noticia.update({ titulo, descripcion, fecha });
        res.json({ message: 'Noticia actualizada correctamente', noticia });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar noticia' });
    }
};
