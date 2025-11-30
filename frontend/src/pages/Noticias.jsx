import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Button, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent,
    DialogActions, TextField, Chip
} from '@mui/material';
import { useFormik } from 'formik';
import * as yup from 'yup';
import api from '../services/api';

const Noticias = () => {
    const [noticias, setNoticias] = useState([]);
    const [open, setOpen] = useState(false);

    const fetchNoticias = async () => {
        try {
            const response = await api.get('/empresa/noticias');
            setNoticias(response.data);
        } catch (error) {
            console.error('Error fetching noticias:', error);
            // Mock data
            setNoticias([
                { id: 1, titulo: 'Nueva línea de producción', fecha: '2023-11-01', estado: 'publicada' },
                { id: 2, titulo: 'Búsqueda de personal', fecha: '2023-11-15', estado: 'pendiente' }
            ]);
        }
    };

    useEffect(() => {
        fetchNoticias();
    }, []);

    const formik = useFormik({
        initialValues: {
            titulo: '',
            descripcion: '',
            fecha: new Date().toISOString().split('T')[0],
        },
        validationSchema: yup.object({
            titulo: yup.string().required('Título requerido'),
            descripcion: yup.string().required('Descripción requerida'),
            fecha: yup.date().required('Fecha requerida'),
        }),
        onSubmit: async (values) => {
            try {
                await api.post('/empresa/noticias', values);
                fetchNoticias();
                setOpen(false);
                formik.resetForm();
            } catch (error) {
                console.error('Error creating noticia:', error);
            }
        },
    });

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Noticias y Proyectos</Typography>
                <Button variant="contained" onClick={() => setOpen(true)}>Nueva Noticia</Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Título</TableCell>
                            <TableCell>Fecha</TableCell>
                            <TableCell>Estado</TableCell>
                            <TableCell>Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {noticias.map((noticia) => (
                            <TableRow key={noticia.id}>
                                <TableCell>{noticia.titulo}</TableCell>
                                <TableCell>{noticia.fecha}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={noticia.estado}
                                        color={noticia.estado === 'publicada' ? 'success' : 'warning'}
                                        size="small"
                                    />
                                </TableCell>
                                <TableCell>
                                    <Button size="small">Editar</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
                <form onSubmit={formik.handleSubmit}>
                    <DialogTitle>Nueva Noticia</DialogTitle>
                    <DialogContent>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                            <TextField
                                label="Título"
                                name="titulo"
                                value={formik.values.titulo}
                                onChange={formik.handleChange}
                                error={formik.touched.titulo && Boolean(formik.errors.titulo)}
                                helperText={formik.touched.titulo && formik.errors.titulo}
                            />
                            <TextField
                                label="Descripción"
                                name="descripcion"
                                multiline
                                rows={4}
                                value={formik.values.descripcion}
                                onChange={formik.handleChange}
                                error={formik.touched.descripcion && Boolean(formik.errors.descripcion)}
                                helperText={formik.touched.descripcion && formik.errors.descripcion}
                            />
                            <TextField
                                label="Fecha"
                                name="fecha"
                                type="date"
                                InputLabelProps={{ shrink: true }}
                                value={formik.values.fecha}
                                onChange={formik.handleChange}
                            />
                        </Box>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpen(false)}>Cancelar</Button>
                        <Button type="submit" variant="contained">Guardar</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default Noticias;
