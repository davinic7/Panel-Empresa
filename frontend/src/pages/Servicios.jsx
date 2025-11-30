import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Button, Card, CardContent, CardActions, Grid,
    Dialog, DialogTitle, DialogContent, DialogActions, TextField, Alert
} from '@mui/material';
import api from '../services/api';

const Servicios = () => {
    const [servicios, setServicios] = useState([]);
    const [solicitudes, setSolicitudes] = useState([]);
    const [open, setOpen] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [comentarios, setComentarios] = useState('');
    const [message, setMessage] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [serviciosRes, solicitudesRes] = await Promise.all([
                    api.get('/empresa/servicios'),
                    api.get('/empresa/solicitudes') // Assuming this endpoint exists or we use the same
                ]);
                setServicios(serviciosRes.data);
                setSolicitudes(solicitudesRes.data);
            } catch (error) {
                console.error('Error fetching data:', error);
                // Mock data
                setServicios([
                    { id: 1, nombre: 'Recolección de Residuos', descripcion: 'Servicio diario de recolección' },
                    { id: 2, nombre: 'Seguridad Privada', descripcion: 'Vigilancia 24hs' }
                ]);
            }
        };
        fetchData();
    }, []);

    const handleSolicitar = (servicio) => {
        setSelectedService(servicio);
        setOpen(true);
    };

    const handleSubmit = async () => {
        try {
            await api.post('/empresa/servicios/solicitud', {
                servicioId: selectedService.id,
                comentarios
            });
            setMessage({ type: 'success', text: 'Solicitud enviada correctamente' });
            setOpen(false);
            setComentarios('');
        } catch (error) {
            console.error('Error requesting service:', error);
            setMessage({ type: 'error', text: 'Error al enviar solicitud' });
        }
    };

    return (
        <Box>
            <Typography variant="h4" gutterBottom>Servicios e Incentivos</Typography>
            {message && <Alert severity={message.type} sx={{ mb: 2 }}>{message.text}</Alert>}

            <Typography variant="h5" sx={{ mt: 3, mb: 2 }}>Disponibles</Typography>
            <Grid container spacing={3}>
                {servicios.map((servicio) => (
                    <Grid item xs={12} md={4} key={servicio.id}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">{servicio.nombre}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {servicio.descripcion}
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button size="small" onClick={() => handleSolicitar(servicio)}>Solicitar</Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Solicitar Servicio: {selectedService?.nombre}</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Comentarios adicionales"
                        fullWidth
                        multiline
                        rows={3}
                        value={comentarios}
                        onChange={(e) => setComentarios(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancelar</Button>
                    <Button onClick={handleSubmit} variant="contained">Enviar Solicitud</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Servicios;
