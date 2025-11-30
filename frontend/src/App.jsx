import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Container, Box, Button, Drawer, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import BusinessIcon from '@mui/icons-material/Business';
import ArticleIcon from '@mui/icons-material/Article';
import BuildIcon from '@mui/icons-material/Build';

import Dashboard from './pages/Dashboard';
import Perfil from './pages/Perfil';
import Noticias from './pages/Noticias';
import Servicios from './pages/Servicios';

const drawerWidth = 240;

function App() {
    return (
        <Router>
            <Box sx={{ display: 'flex' }}>
                <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
                    <Toolbar>
                        <Typography variant="h6" noWrap component="div">
                            Panel Empresa - InduCat
                        </Typography>
                    </Toolbar>
                </AppBar>
                <Drawer
                    variant="permanent"
                    sx={{
                        width: drawerWidth,
                        flexShrink: 0,
                        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
                    }}
                >
                    <Toolbar />
                    <Box sx={{ overflow: 'auto' }}>
                        <List>
                            <ListItem button component={Link} to="/">
                                <ListItemIcon><DashboardIcon /></ListItemIcon>
                                <ListItemText primary="Dashboard" />
                            </ListItem>
                            <ListItem button component={Link} to="/perfil">
                                <ListItemIcon><BusinessIcon /></ListItemIcon>
                                <ListItemText primary="Perfil" />
                            </ListItem>
                            <ListItem button component={Link} to="/noticias">
                                <ListItemIcon><ArticleIcon /></ListItemIcon>
                                <ListItemText primary="Noticias" />
                            </ListItem>
                            <ListItem button component={Link} to="/servicios">
                                <ListItemIcon><BuildIcon /></ListItemIcon>
                                <ListItemText primary="Servicios" />
                            </ListItem>
                        </List>
                    </Box>
                </Drawer>
                <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                    <Toolbar />
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/perfil" element={<Perfil />} />
                        <Route path="/noticias" element={<Noticias />} />
                        <Route path="/servicios" element={<Servicios />} />
                    </Routes>
                </Box>
            </Box>
        </Router>
    );
}

export default App;
