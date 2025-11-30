const express = require('express');
const router = express.Router();
const empresaController = require('../controllers/empresaController');
const noticiaController = require('../controllers/noticiaController');
const servicioController = require('../controllers/servicioController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

// Perfil
router.get('/perfil', empresaController.getPerfil);
router.put('/perfil', empresaController.updatePerfil);

// Noticias
router.get('/noticias', noticiaController.getNoticias);
router.post('/noticias', noticiaController.createNoticia);
router.put('/noticias/:id', noticiaController.updateNoticia);

// Servicios
router.get('/servicios', servicioController.getServicios);
router.post('/servicios/solicitud', servicioController.solicitarServicio);
router.get('/solicitudes', servicioController.getSolicitudes); // Extra endpoint for dashboard

// Dashboard (Simple summary)
router.get('/dashboard', async (req, res) => {
    // This could be moved to a dashboardController
    try {
        const { Noticia, SolicitudServicio, Empresa } = require('../models');
        const empresaId = req.user.empresaId;

        const noticiasCount = await Noticia.count({ where: { empresaId } });
        const solicitudesCount = await SolicitudServicio.count({ where: { empresaId } });
        const empresa = await Empresa.findByPk(empresaId);

        const perfilCompleto = empresa.cuit && empresa.razonSocial && empresa.direccion; // Simple check

        res.json({
            noticiasCount,
            solicitudesCount,
            perfilCompleto: !!perfilCompleto
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener dashboard' });
    }
});

module.exports = router;
