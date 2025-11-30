import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { TextField, Button, Grid, Paper, Typography, Box, Checkbox, FormControlLabel, Alert } from '@mui/material';
import api from '../services/api';

const validationSchema = yup.object({
    razonSocial: yup.string().required('Razón Social es requerida'),
    cuit: yup.string().required('CUIT es requerido'),
    email: yup.string().email('Email inválido').required('Email es requerido'),
});

const Perfil = () => {
    const [message, setMessage] = useState(null);

    const formik = useFormik({
        initialValues: {
            razonSocial: '',
            cuit: '',
            rubro: '',
            contacto: '',
            telefono: '',
            direccion: '',
            email: '',
            totalEmpleados: 0,
            exporta: false,
            importa: false,
        },
        validationSchema: validationSchema,
        onSubmit: async (values) => {
            try {
                await api.put('/empresa/perfil', values);
                setMessage({ type: 'success', text: 'Perfil actualizado correctamente' });
            } catch (error) {
                console.error('Error updating profile:', error);
                setMessage({ type: 'error', text: 'Error al actualizar perfil' });
            }
        },
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/empresa/perfil');
                formik.setValues(response.data);
            } catch (error) {
                console.error('Error fetching profile:', error);
                // Mock data for demo
                formik.setValues({
                    razonSocial: 'Empresa Demo S.A.',
                    cuit: '30-12345678-9',
                    rubro: 'Tecnología',
                    contacto: 'Juan Perez',
                    telefono: '123456789',
                    direccion: 'Parque Industrial Lote 1',
                    email: 'contacto@empresa.com',
                    totalEmpleados: 50,
                    exporta: true,
                    importa: false
                });
            }
        };

        fetchProfile();
    }, []);

    return (
        <Box>
            <Typography variant="h4" gutterBottom>Perfil de Empresa</Typography>
            {message && <Alert severity={message.type} sx={{ mb: 2 }}>{message.text}</Alert>}
            <Paper sx={{ p: 3 }}>
                <form onSubmit={formik.handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                id="razonSocial"
                                name="razonSocial"
                                label="Razón Social"
                                value={formik.values.razonSocial}
                                onChange={formik.handleChange}
                                error={formik.touched.razonSocial && Boolean(formik.errors.razonSocial)}
                                helperText={formik.touched.razonSocial && formik.errors.razonSocial}
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                id="cuit"
                                name="cuit"
                                label="CUIT"
                                value={formik.values.cuit}
                                onChange={formik.handleChange}
                                error={formik.touched.cuit && Boolean(formik.errors.cuit)}
                                helperText={formik.touched.cuit && formik.errors.cuit}
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                id="email"
                                name="email"
                                label="Email"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                error={formik.touched.email && Boolean(formik.errors.email)}
                                helperText={formik.touched.email && formik.errors.email}
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                id="rubro"
                                name="rubro"
                                label="Rubro"
                                value={formik.values.rubro}
                                onChange={formik.handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                id="contacto"
                                name="contacto"
                                label="Nombre de Contacto"
                                value={formik.values.contacto}
                                onChange={formik.handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                id="telefono"
                                name="telefono"
                                label="Teléfono"
                                value={formik.values.telefono}
                                onChange={formik.handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} md={12}>
                            <TextField
                                fullWidth
                                id="direccion"
                                name="direccion"
                                label="Dirección"
                                value={formik.values.direccion}
                                onChange={formik.handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <TextField
                                fullWidth
                                id="totalEmpleados"
                                name="totalEmpleados"
                                label="Total Empleados"
                                type="number"
                                value={formik.values.totalEmpleados}
                                onChange={formik.handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <FormControlLabel
                                control={<Checkbox checked={formik.values.exporta} onChange={formik.handleChange} name="exporta" />}
                                label="Exporta"
                            />
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <FormControlLabel
                                control={<Checkbox checked={formik.values.importa} onChange={formik.handleChange} name="importa" />}
                                label="Importa"
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <Button color="primary" variant="contained" type="submit">
                                Guardar Cambios
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Box>
    );
};

export default Perfil;
