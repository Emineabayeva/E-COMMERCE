// src/components/ui/Profile.jsx

import React, { useState } from 'react';
import {
  Container,
  Grid,
  Paper,
  Box,
  Typography,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Button,
  Tooltip,
} from '@mui/material';
import { createTheme } from '@mui/material/styles';
import {
  AccountCircle,
  ShoppingBag,
  LocationOn,
  Payment,
  Edit,
  ExitToApp,
} from '@mui/icons-material';

const Profile = () => {
  const [activeSection, setActiveSection] = useState('account');

  // Öncə palitranı ayırıb təyin edirik
  const coffeePalette = {
    primary: {
      main: '#5C4033',
      light: '#7B5B4C',
    },
    secondary: {
      main: '#C0A080',
      light: '#D4C0A8',
    },
    background: {
      default: '#F5F5DC',
      paper: '#FFFFFF', // Əlavə olaraq paper rəngini də buraya əlavə etdim
    },
    text: {
      primary: '#3D2B1F',
      secondary: '#8B6A56',
    },
  };

  // İndi isə theme obyektini yaradarkən bu palitradan istifadə edirik
  const theme = createTheme({
    palette: coffeePalette,
    typography: {
      fontFamily: 'Roboto, sans-serif',
      h4: { fontWeight: 600 },
      h5: { fontWeight: 500, color: coffeePalette.primary.main },
      body1: { color: coffeePalette.text.primary },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)',
            borderRadius: '12px',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: '8px',
          },
        },
      },
      MuiListItem: {
        styleOverrides: {
          root: {
            '&.Mui-selected': {
              backgroundColor: coffeePalette.secondary.light,
              color: coffeePalette.primary.main,
              '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
                color: coffeePalette.primary.main,
                fontWeight: 'bold',
              },
            },
          },
        },
      },
    },
  });

  const renderContent = () => {
    switch (activeSection) {
      case 'account':
        return (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main, mb: 2 }}>
              Hesab Məlumatları
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Ad</Typography>
                <Typography variant="body1">Zeyneb İbrahimli</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Elektron poçt</Typography>
                <Typography variant="body1">Zeyneb.ibrahimli@example.com</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Telefon nömrəsi</Typography>
                <Typography variant="body1">+994 70 567 89 01</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" color="text.secondary">Şifrə</Typography>
                <Typography variant="body1">***********</Typography>
              </Grid>
            </Grid>
            <Button
              variant="contained"
              sx={{ mt: 3, bgcolor: theme.palette.primary.main, '&:hover': { bgcolor: theme.palette.primary.light } }}
            >
              Məlumatları Redaktə Et
            </Button>
          </Box>
        );
      case 'orders':
        return (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main, mb: 2 }}>
              Sifarişlərim
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Heç bir sifarişiniz yoxdur.
            </Typography>
            <Button
              variant="contained"
              sx={{ mt: 3, bgcolor: theme.palette.primary.main, '&:hover': { bgcolor: theme.palette.primary.light } }}
            >
              Alış-verişə Başla
            </Button>
          </Box>
        );
      case 'addresses':
        return (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main, mb: 2 }}>
              Ünvanlarım
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Hələ heç bir ünvan əlavə edilməyib.
            </Typography>
            <Button
              variant="contained"
              sx={{ mt: 3, bgcolor: theme.palette.primary.main, '&:hover': { bgcolor: theme.palette.primary.light } }}
            >
              Yeni Ünvan Əlavə Et
            </Button>
          </Box>
        );
      case 'payment':
        return (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ color: theme.palette.primary.main, mb: 2 }}>
              Ödəniş Məlumatları
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Heç bir ödəniş məlumatı qeyd edilməyib.
            </Typography>
            <Button
              variant="contained"
              sx={{ mt: 3, bgcolor: theme.palette.primary.main, '&:hover': { bgcolor: theme.palette.primary.light } }}
            >
              Yeni Kart Əlavə Et
            </Button>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4, bgcolor: theme.palette.background.default, p: 4, borderRadius: 2 }}>
      <Paper sx={{ p: 4, borderRadius: 2, position: 'relative', bgcolor: theme.palette.background.paper }}>
        <Grid container spacing={4}>
          {/* Sol tərəf: Naviqasiya Menyu */}
          <Grid
            item
            xs={12}
            md={4}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              pr: { md: 4 },
              borderRight: { md: `1px solid ${theme.palette.secondary.light}` },
            }}
          >
            <Avatar
              alt="User Profile"
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop"
              sx={{
                width: 150,
                height: 150,
                mb: 2,
                border: `4px solid ${theme.palette.primary.main}`,
                boxShadow: '0px 0px 15px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Typography variant="h5" component="h1" gutterBottom sx={{ color: theme.palette.primary.main }}>
              Zeyneb İbrahimli
            </Typography>
            <Typography variant="subtitle1" sx={{ mb: 2, color: theme.palette.text.secondary }}>
              Zeyneb.ibrahimli@example.com
            </Typography>
            
            <Divider sx={{ width: '80%', my: 3 }} />

            <List sx={{ width: '100%' }}>
              <ListItem
                button
                selected={activeSection === 'account'}
                onClick={() => setActiveSection('account')}
              >
                <ListItemIcon sx={{ color: activeSection === 'account' ? theme.palette.primary.main : theme.palette.text.secondary }}>
                  <AccountCircle />
                </ListItemIcon>
                <ListItemText primary="Hesabım" />
              </ListItem>
              <ListItem
                button
                selected={activeSection === 'orders'}
                onClick={() => setActiveSection('orders')}
              >
                <ListItemIcon sx={{ color: activeSection === 'orders' ? theme.palette.primary.main : theme.palette.text.secondary }}>
                  <ShoppingBag />
                </ListItemIcon>
                <ListItemText primary="Sifarişlərim" />
              </ListItem>
              <ListItem
                button
                selected={activeSection === 'addresses'}
                onClick={() => setActiveSection('addresses')}
              >
                <ListItemIcon sx={{ color: activeSection === 'addresses' ? theme.palette.primary.main : theme.palette.text.secondary }}>
                  <LocationOn />
                </ListItemIcon>
                <ListItemText primary="Ünvanlarım" />
              </ListItem>
              <ListItem
                button
                selected={activeSection === 'payment'}
                onClick={() => setActiveSection('payment')}
              >
                <ListItemIcon sx={{ color: activeSection === 'payment' ? theme.palette.primary.main : theme.palette.text.secondary }}>
                  <Payment />
                </ListItemIcon>
                <ListItemText primary="Ödəniş Məlumatları" />
              </ListItem>
            </List>
            <Box sx={{ mt: 'auto', width: '100%' }}>
              <Divider sx={{ my: 2 }} />
              <Button
                variant="outlined"
                startIcon={<ExitToApp />}
                fullWidth
                sx={{
                  color: theme.palette.primary.main,
                  borderColor: theme.palette.primary.main,
                  '&:hover': {
                    bgcolor: theme.palette.primary.light,
                    color: '#fff',
                  },
                }}
              >
                Çıxış
              </Button>
            </Box>
          </Grid>

          {/* Sağ tərəf: Dinamik Məzmun */}
          <Grid item xs={12} md={8}>
            {renderContent()}
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default Profile;